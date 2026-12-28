#!/usr/bin/env python3
"""neutron_star.py -- the neutron star the Star Slice supernova leaves, solved from the Tolman-Oppenheimer-Volkoff
equations with the SLy equation of state in the piecewise polytrope form of Read, Lackey, Owen and Friedman 2009
(Phys. Rev. D 79, 124032, arXiv:0812.2163): crust Table II, core Table III (log p1 = 34.384, Gamma 3.005, 2.988, 2.851,
dividing densities 10^14.7 and 10^15.0 g/cm^3).

The star is picked by its baryon (rest) mass, which is what the explosion run cut out at the center (MESA's m_center),
since the number of baryons is kept when the core collapses; the gravitational mass comes out smaller (binding energy).

    python3 neutron_star.py --mb 1.5156 > ns.json     # prints JSON: radius, masses and the layer table the page draws

Layer boundaries (densities, g/cm^3): neutron drip 4.3e11 (Haensel, Potekhin and Yakovlev 2007, Neutron Stars 1,
ch. 3); crust to core 1.28e14 (SLy, Douchin and Haensel 2001, A&A 380, 151: n = 0.076 fm^-3); nuclear saturation density
2.8e14 (rho_nuc as in Read et al. 2009); the inner core is taken from twice that, where the composition is unknown.
"""
import argparse, json, math

G, C, MSUN = 6.67430e-8, 2.99792458e10, 1.98841e33
CRUST = [(6.80110e-09, 1.58425, 2.44034e+07), (1.06186e-06, 1.28733, 3.78358e+11), (5.32697e+01, 0.62223, 2.62780e+12),
         (3.99874e-08, 1.35692, None)]
LOGP1, G1, G2, G3, RHO1, RHO2 = 34.384, 3.005, 2.988, 2.851, 10 ** 14.7, 10 ** 15.0

def build_eos():
    pieces = []   # (rho_start, K, Gamma, a) with eps = (1 + a) rho + K rho^Gamma / (Gamma - 1)   [eps/c^2 in g/cm^3; p/c^2]
    K1 = 10 ** LOGP1 / RHO1 ** G1
    # crust pieces, then core piece 1 starting where it meets the last crust piece
    # Table II's K_i give p/c^2 in g/cm^3 (p = K_i c^2 rho^Gamma_i in dyn/cm^2): a check is that the last crust piece then
    # meets the core piece near 1e14 g/cm^3, as the paper says
    K3c, G3c = CRUST[3][0] * C ** 2, CRUST[3][1]
    rho_m = (K3c / K1) ** (1 / (G1 - G3c))
    starts = [0.0, CRUST[0][2], CRUST[1][2], CRUST[2][2], rho_m, RHO1, RHO2]
    Ks = [CRUST[0][0] * C ** 2, CRUST[1][0] * C ** 2, CRUST[2][0] * C ** 2, K3c, K1]
    Gs = [CRUST[0][1], CRUST[1][1], CRUST[2][1], G3c, G1, G2, G3]
    K2 = K1 * RHO1 ** (G1 - G2); K3 = K2 * RHO2 ** (G2 - G3); Ks += [K2, K3]
    a = 0.0
    for i in range(7):
        if i > 0:
            r = starts[i]
            Kp, Gp, Ki, Gi = Ks[i - 1], Gs[i - 1], Ks[i], Gs[i]
            # continuity of energy density
            eps_prev = (1 + pieces[-1][3]) * r + Kp * r ** Gp / (Gp - 1) / C ** 2
            a = eps_prev / r - 1 - Ki * r ** (Gi - 1) / (Gi - 1) / C ** 2
        pieces.append((starts[i], Ks[i], Gs[i], a))
    return pieces

PIECES = build_eos()

def piece(rho):
    k = 0
    for i, pc in enumerate(PIECES):
        if rho >= pc[0]: k = i
    return PIECES[k]

def p_of_rho(rho):
    _, K, Gm, _ = piece(rho); return K * rho ** Gm
def eps_of_rho(rho):   # energy density / c^2, g/cm^3
    _, K, Gm, a = piece(rho); return (1 + a) * rho + K * rho ** Gm / (Gm - 1) / C ** 2
def rho_of_p(p):
    for i in range(len(PIECES) - 1, -1, -1):
        r0, K, Gm, _ = PIECES[i]
        rho = (p / K) ** (1 / Gm)
        if rho >= r0: return rho
    return (p / PIECES[0][1]) ** (1 / PIECES[0][2])

def tov(rho_c, dr=2.0):
    """integrate outward from the center (cm); returns rows (r, m_grav, m_baryon, rho, p)"""
    p = p_of_rho(rho_c); r = 1.0; e = eps_of_rho(rho_c)
    m = 4 / 3 * math.pi * r ** 3 * e; mb = 4 / 3 * math.pi * r ** 3 * rho_c
    rows = [(0.0, 0.0, 0.0, rho_c, p)]
    def deriv(r, m, p):
        rho = rho_of_p(max(p, 1e-30)); e = eps_of_rho(rho)
        dp = -G * (e + p / C ** 2) * (m + 4 * math.pi * r ** 3 * p / C ** 2) / (r * (r - 2 * G * m / C ** 2))
        dm = 4 * math.pi * r * r * e
        dmb = 4 * math.pi * r * r * rho / math.sqrt(1 - 2 * G * m / (r * C ** 2))
        return dm, dp, dmb
    h = 50.0
    while p > 1e8:   # stop near the surface (p ~ 1e8 dyn/cm^2: rho ~ 1e3 g/cm^3, within a few meters of the top)
        k1 = deriv(r, m, p)
        if p + h * k1[1] < 0.5 * p: h *= 0.5; continue
        k2 = deriv(r + h / 2, m + h / 2 * k1[0], p + h / 2 * k1[1])
        k3 = deriv(r + h / 2, m + h / 2 * k2[0], p + h / 2 * k2[1])
        k4 = deriv(r + h, m + h * k3[0], p + h * k3[1])
        m += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
        pn = p + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
        mb += h / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])
        r += h; p = pn
        rows.append((r, m, mb, rho_of_p(max(p, 1e-30)), p))
        if abs(k1[1]) > 0: h = min(200.0, max(1e-3, 0.02 * p / abs(k1[1])))
    return rows

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--mb', type=float, required=True, help='baryon mass in Msun')
    a = ap.parse_args()
    lo, hi = 14.3, 15.6
    for _ in range(50):   # bisection in log central density on the baryon mass
        mid = (lo + hi) / 2
        mb = tov(10 ** mid)[-1][2] / MSUN
        if mb < a.mb: lo = mid
        else: hi = mid
    rows = tov(10 ** ((lo + hi) / 2))
    R, M, MB = rows[-1][0], rows[-1][1], rows[-1][2]
    bounds = {'drip': 4.3e11, 'crust_core': 1.28e14, 'inner_core': 2 * 2.8e14}
    def radius_at(rho):
        for r, m, mb, d, p in rows:
            if d < rho: return r
        return 0.0
    # thin the table to about 120 rows, even in radius, plus the layer edges
    step = max(1, len(rows) // 120)
    tab = [[round(r / 1e5, 5), round(m / MSUN, 5), float('%.5g' % d), float('%.5g' % p)] for r, m, mb, d, p in rows[::step]] + \
          [[round(R / 1e5, 5), round(M / MSUN, 5), float('%.5g' % rows[-1][3]), float('%.5g' % rows[-1][4])]]
    out = {'eos': 'SLy (Read et al. 2009 piecewise polytrope)', 'baryon_mass': round(MB / MSUN, 4), 'mass': round(M / MSUN, 4),
           'radius_km': round(R / 1e5, 3), 'rho_c': float('%.4g' % rows[0][3]),
           'r_inner_core_km': round(radius_at(bounds['inner_core']) / 1e5, 3), 'r_core_km': round(radius_at(bounds['crust_core']) / 1e5, 3),
           'r_drip_km': round(radius_at(bounds['drip']) / 1e5, 3), 'table_r_km_m_rho_p': tab}
    print(json.dumps(out))

if __name__ == '__main__':
    main()
