/* Interactive worksheets (Claude, tools side; the handouts themselves are GPT's Markdown and are not edited).
   Loaded by _includes/head-custom.html on every Markdown page, before MathJax, so it runs on the parsed page before any math is
   typeset. It does nothing unless the page is a student worksheet listed in ENABLED. On those pages it:
   - turns every empty cell of the data tables into a text field, with Add a row and Add another copy of the table;
   - puts an answer box under each numbered item in Before the lab / Before the activity, Analysis and Questions, and one under
     Uncertainty;
   - saves everything in this browser (localStorage) as the student types;
   - exports: Print or save as PDF, the data tables as CSV, and a save file (JSON) that can be opened again on another computer.
   Nothing on the page is changed except what is added here. The demos are not touched. */
(function () {
  'use strict';
  /* Other languages (demos/lib/i18n.md): text this script shows only after the page has loaded (status lines, warnings, fit results,
     a second copy of a table) goes through VDI18N.t, English first and its { name: value } pairs after, so tools/i18n.cjs common takes each literal from this
     source into the shared catalog. This local VDI18N passes to the site's (demos/lib/i18n.js) and, without it, gives the English
     with each {name} filled, so English pages show exactly what they always did. Names this script reads from the page (headings,
     column headings, link text) are read on its first pass, before the page is translated, so they stay English in saved files. */
  const VDI18N = { t: (s, v) => (window.VDI18N ? window.VDI18N.t(s, v) : String(s).replace(/\{([A-Za-z_]\w*)\}/g, (a, n) => (v && v[n] != null ? String(v[n]) : a))) };
  /* the page is being translated, or its strings collected (tools/i18n.cjs harvest): what students type is marked translate="no" */
  const OTHER_LANG = !!(window.VDI18N && (window.VDI18N.lang !== 'en' || /[?&]i18n=collect/.test(location.search)));
  /* boxes this script fills only with text it has translated already (status lines, the bar under a table, the graph and its fit,
     readings from the demo, the changed worksheet box): i18n.js leaves them alone, so the harvest keeps the VDI18N.t patterns
     and not every filled in result */
  const SKIP = OTHER_LANG ? '' : null;
  /* Physics I worksheets (physics-1.html). Add a worksheet's file name here to make it interactive. */
  const PHYSICS_I = ['collisions', 'estimation-and-evidence', 'fluids', 'forces', 'impulse', 'kepler-orbits',
    'measurement-and-units', 'motion-graphs', 'pendulum', 'potential-curves', 'projectile-drag', 'rotation', 'rotational-dynamics',
    'springs', 'springs-driven', 'springs-series-parallel', 'stress-strain', 'viscometer', 'force-table', 'gyroscope', 'circular-motion', 'rocket',
    'gravity-near-earth', 'tides', 'gps-clocks' /* gravitation, Vol. 1 ch. 13, 2026-10-24 */,
    'relative-motion', 'apparent-weight', 'center-of-mass' /* cart launch, elevator, center of mass demos, 2026-10-24 */,
    'static-equilibrium', 'catenary', 'double-pendulum' /* Static Equilibrium, Hanging Chains and Arches, Pendulums and Chaos demos, 2026-10-24 */,
    'vectors' /* components, sums, differences and products, Vectors demo, 2026-10-24 */,
    'shear-bulk' /* Shear and Bulk tests of the Stress and Strain demo, 2026-10-24 */,
    'pipe-flow' /* Flow in a pipe experiment of the Falling Ball Viscometer demo, 2026-10-24 */,
    'cavendish' /* torsion balance, The Cavendish Experiment demo, 2026-10-24 */,
    'terminal-velocity' /* skydiver and coffee filters, Terminal Velocity demo, 2026-10-24 */,
    'atwood' /* Atwood's machine setup of the Forces and Friction demo, 2026-10-31 */,
    'normal-modes' /* chain of ten and grid of pucks, Springs Sandbox, 2026-10-31 */,
    'measurement-uncertainty' /* random scatter and bias in g, Measurement Uncertainty demo, 2026-11-16 */,
    'numerical-methods' /* Euler, symplectic Euler, Verlet and RK4, Numerical Methods for Motion demo, 2026-11-16 */,
    'spherical-pendulum' /* conical pendulum and Airy's turning ellipse, Spherical pendulum scene of Pendulums, 2026-11-16 */,
    'taylor-small-angle' /* sin θ ≈ θ to 1%, then the Pendulums demo's exact period, Taylor Polynomials and Series demo, 2026-11-19 */];
  const ENABLED = PHYSICS_I.slice();
  /* Readings a demo hands over with its Export to worksheet button (localStorage key vd-handoff:<worksheet>). For each worksheet:
     the demo's name and, for each column of the worksheet's first data table, what fills it: a column of the demo's CSV, '#name' for
     a value from the CSV's header lines, a function of the row (r, keyed by CSV column) and those values (h), or null (left alone).
     Every value is the demo's own, in the units of the worksheet's column; nothing is converted except where a function says so. */
  const both = (...ks) => (r) => ks.map((k) => r[k]).filter((v) => v !== '' && v != null).join(', ');
  const sig = (v) => (isFinite(v) && v !== '' ? String(+(+v).toPrecision(6)) : '');
  const FROM_DEMO = {
    pendulum: { demo: 'Pendulums', cols: ['row', 'type', 'L_m', 'theta0_deg', 'm_kg', 'T_s', 'T2_s2', null] },
    /* Row | L as read (m) | θ₀ (°) | Timer | Swings N | Time t (s) | Period T = t/N (s) | T² (s²) | Length read to */
    /* Reading | θ₀ (°) | Sideways push | Narrowest θ (°) | Widest θ (°) | Swing (s) | Turn in that swing (°) | δ (°) | One turn round (s) | cos θ₀ | T² | a b */
    /* Reading | Order n | θ (rad) | sin θ | Tₙ(θ) | Relative error (%); Table 2 (the Pendulums demo's periods) is typed */
    'taylor-small-angle': { demo: 'Taylor Polynomials and Series', cols: ['row', 'n', 'x', 'f_x', 'Tn_x', 'rel_err_pct'] },
    'spherical-pendulum': { demo: 'Pendulums', cols: ['row', 'theta0_deg', 'push', 'thmin_deg', 'thmax_deg', 'swing_s', 'turn_deg', 'orbit_turn_deg', 'turn_round_s', null, null, null] },
    'measurement-uncertainty': { demo: 'Measurement Uncertainty', cols: ['row', 'L_m', 'theta0_deg', 'timer', 'swings', 't_s', 'T_s', 'T2_s2', 'read_to'] },
    /* Bumper | m (kg) | v_before (m/s) | v_after (m/s) | Rate (Hz) | Area A (N s) | Δp (kg m/s, the student's) | Peak (N) | Contact time (s, from the demo's ms) */
    impulse: { demo: 'Impulse and Momentum', cols: [both('row', 'bumper'), 'm_kg', 'v_before_m_per_s', 'v_after_m_per_s', 'rate_Hz', 'area_N_s', null, 'peak_N', (r) => (r.contact_ms !== '' && r.contact_ms != null ? (+r.contact_ms / 1000).toFixed(4) : '')] },
    collisions: { demo: 'Collisions', cols: [both('row', 'bumper'), 'm1_kg', 'm2_kg', 'u1_m_per_s', 'u2_m_per_s', 'v1_after_m_per_s', 'v2_after_m_per_s'] },
    fluids: { demo: 'Fluids', cols: [(r) => [r.scene, r.liquid].concat(r.depth_d_m ? [`d = ${r.depth_d_m} m`] : []).filter(Boolean).join(', '),
      both('depth_h_m', 'D1_m', 'D2_m'), both('P_Pa', 'h1_m', 'h2_m'),
      (r) => (r.block_edge_L_m !== '' && r.block_edge_L_m != null ? sig(Math.pow(+r.block_edge_L_m, 3)) : ''), /* block volume L³ from its edge */
      'scale_in_air_W_N', 'scale_T_N', 'Q_m3_s'],
      /* mystery blocks (every row a mystery block) go to the second table: Block | W | T | water caught V | ρ | Material | W − T */
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => /^Mystery block/.test(r.preset || '')), cols: [(r) => r.preset.replace(/^Mystery block\s*/, ''), 'scale_in_air_W_N', 'scale_T_N', 'beaker_V_m3', null, null, null] }] },
    /* Atwood's machine: Run | m | m₂ | t | a | x = (m₂ − m)/(m + m₂). A series with one difference m₂ − m and several totals goes to
       the second table: Run | m | m₂ | t | a | m + m₂ | 1/a */
    atwood: { demo: "Forces and Friction (Atwood's machine)", cols: ['row', 'm_kg', 'm2_kg', 't_gate_s', 'a_m_per_s2',
      (r) => (+r.m_kg + +r.m2_kg > 0 ? sig((r.m2_kg - r.m_kg) / (+r.m_kg + +r.m2_kg)) : '')],
      alt: [{ table: 1, when: (rows) => rows.length > 1 && new Set(rows.map((r) => (r.m2_kg - r.m_kg).toFixed(2))).size === 1 && new Set(rows.map((r) => (+r.m_kg + +r.m2_kg).toFixed(2))).size > 1,
        cols: ['row', 'm_kg', 'm2_kg', 't_gate_s', 'a_m_per_s2', (r) => sig(+r.m_kg + +r.m2_kg), (r) => (+r.a_m_per_s2 > 0 ? sig(1 / r.a_m_per_s2) : '')] }] },
    forces: { demo: 'Forces and Friction', cols: ['row', 'm_kg', 'theta_deg', null, (r, h) => (r.t_gate_s ? h.gate_distance_m || '' : ''), 't_gate_s', 'a_m_per_s2', null] },
    'kepler-orbits': { demo: 'Kepler Orbits', cols: [both('row', 'preset'), 'M_Msun', 'ruler_d12_AU', 'a_AU', 'timer_T_yr', 'a3_AU3', 'T2_yr2'] },
    /* Reading | Planet | Height h (km) | Latitude (°) | r (Mm) | Gravity alone GM/r² (m/s²) | Effective g (m/s²) | Real Earth at sea level (m/s²) | 1/r² (1/Mm²) | cos² of latitude */
    'gravity-near-earth': { demo: 'Gravity Near Earth', cols: ['row', (r) => r.planet + (r.rotation === 'off' ? ', not rotating' : ''), 'h_km', 'lat_deg', 'r_Mm', 'g_grav_m_s2', 'g_eff_m_s2', 'g_wgs84_m_s2', null, null] },
    /* Reading | Moon's distance d (Earth radii) | Pull at Earth's center (μm/s²) | Tidal pull, near side (μm/s²) | Tidal pull, far side (μm/s²) | Mean of near and far (μm/s²) | 1/d² (d in Earth radii) | 1/d³ (d in Earth radii) */
    tides: { demo: 'Tides', cols: ['row', 'd_RE', 'pull_um_s2', 'tidal_near_um_s2', 'tidal_far_um_s2', null, null, null] },
    /* Reading | Second clock | r (km) | Speed v (km/s) | Gravity part (μs/day) | Speed part (μs/day) | Net gain (μs/day) | 1/r (1/Mm) | v² (km²/s²) */
    'gps-clocks': { demo: 'GPS Clocks and Relativity', cols: ['row', (r) => r.second_clock + (r.ground_turns === 'no' ? ', ground clock at rest' : ''), 'r_km', 'v_km_s', 'grav_us_per_day', 'speed_us_per_day', 'net_us_per_day', null] },
    'motion-graphs': { demo: 'Motion Graphs', cols: ['row', 't_s', 'x_m', null, null] },
    'projectile-drag': { demo: 'Projectile Range', cols: ['shot', 'v0_m_per_s', 'launch_angle_deg', 'launch_height_m', 'air_resistance', 't_s', 'x_m', 'y_m', 'range_m'] },
    'rotational-dynamics': { demo: 'Rotational Dynamics', cols: ['load', 'm_kg', 'r_m', '#drop_height_m', 't_s', 'a_m_per_s2', 'alpha_rad_per_s2', 'tau_N_m'] },
    springs: { demo: 'Springs', cols: ['row', 'm_kg', 'A_m', 'T_zero_crossings_s', 'N_oscillations', 't_stopwatch_s', 'T_squared_s2'] },
    /* Table 1: Reading | N | h | largest error of Euler, symplectic Euler, Verlet, RK4. A series at one N on several whole numbers
       of periods goes to Table 2 (Reading | Periods | largest energy error of each); a pendulum series to Table 3 (Reading | N |
       Periods | largest error of each | Euler's largest energy error). */
    'numerical-methods': { demo: 'Numerical Methods for Motion', cols: ['row', 'N', 'h', 'largest_euler', 'largest_symplectic', 'largest_verlet', 'largest_rk4'],
      alt: [{ table: 2, when: (rows) => rows.length > 0 && rows.every((r) => /^pendulum/.test(r.system || '')),
        cols: ['row', 'N', 'periods', 'largest_euler', 'largest_symplectic', 'largest_verlet', 'largest_rk4', 'dEmax_euler'] },
      { table: 1, when: (rows) => rows.length > 1 && new Set(rows.map((r) => r.N)).size === 1 && new Set(rows.map((r) => r.periods)).size > 1,
        cols: ['row', 'periods', 'dEmax_euler', 'dEmax_symplectic', 'dEmax_verlet', 'dEmax_rk4'] }] },
    /* split from springs 2026-11-16: driven series, Run | m | k | b | F₀ | ω | steady A | ω/ω₀ | predicted A */
    'springs-driven': { demo: 'Springs', cols: ['row', 'm_kg', 'k_N_per_m', 'b_kg_per_s', 'F0_N', 'omega_drive_rad_per_s', 'A_m', null, null] },
    /* Chain of ten: Reading | Rig | Mode n | N | t (s) | T (s) | f | sin(nπ/22) | predicted f. Grid series (every row a grid mode) go to the
       second table: Reading | Grid | Mode (p, q) | Along | N | t | T | f | √(s_p² + s_q²) | predicted f */
    'normal-modes': { demo: 'Springs and Oscillations (Sandbox)', cols: ['row', (r) => `${r.rig} (${r.k_N_per_m} N/m, ${r.m_kg} kg)`, 'mode', 'N_osc', 't_s', 'T_s', null, null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.p !== '' && r.p != null), cols: ['row', 'rig', (r) => `(${r.p}, ${r.q})`, 'axis', 'N_osc', 't_s', 'T_s', null, null, null] }] },
    'stress-strain': { demo: 'Stress and Strain', cols: ['row', 'd_mm', '#wire_length_m', 'm_kg', 'dL_mm', null, null] },
    /* Shear: Reading | Block | F (kN) | Δx (µm) | F/A | Δx/L₀. Bulk series (every row a bulk test) go to the second table:
       Reading | Sample | F (kN) | Piston Δx (mm) | Strain gauge (µε) | Δp | −ΔV/V₀ */
    'shear-bulk': { demo: 'Stress and Strain', cols: ['row', 'sample', 'F_kN', 'shear_dx_um', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.test === 'bulk'), cols: ['row', 'sample', 'F_kN', 'piston_dx_mm', 'gauge_strain_ue', null, null] }] },
    /* Reading | Liquid and pipe | Valve (%) | V (mL) | t (s) | ΔP (Pa) | Q | v | N_R | Dye (Q, v and N_R are the student's) */
    'cavendish': { demo: 'The Cavendish Experiment', cols: ['row', 'spheres', 't_s', 'S_cm', null, null] },
    /* Reading | Body | m (kg) | t (s) | Fallen y (m) | v (m/s) | a (m/s²) | v² | D (v² and D are the student's). Coffee filter series (every row
       a filter drop) go to the second table: Drop | Filters n | m (kg) | Release height (m) | t at landing (s) | v at landing (m/s) | v² */
    'terminal-velocity': { demo: 'Terminal Velocity', cols: ['row', 'body', 'm_kg', 't_s', 'y_m', 'v_m_s', 'a_m_s2', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.object === 'coffee filters'), cols: ['row', 'n', 'm_kg', 'drop_m', 't_s', 'v_m_s', null] }] },
    'pipe-flow': { demo: 'Falling Ball Viscometer (Flow in a pipe)', cols: ['row', (r) => `${r.liquid}, ${r.pipe_D_mm} mm`, 'valve_percent', 'V_mL', 't_s', 'dP_Pa', null, null, null, 'dye'] },
    /* Force table setup of the Vectors demo. The handout's first data table is expected to have these columns in this order:
       Trial | m₁ (kg) | θ₁ (°) | m₂ (kg) | θ₂ (°) | m₃ (kg) | θ₃ (°) | m₄ (kg) | θ₄ (°) | Ring centered?  (more columns may follow). */
    'force-table': { demo: 'Vectors (Force table)', cols: ['trial', 'm1_kg', 'theta1_deg', 'm2_kg', 'theta2_deg', 'm3_kg', 'theta3_deg', 'm4_kg', 'theta4_deg', 'ring'] },
    /* Vector setups of the Vectors demo: Trial | Setup | A_x | A_y | B_x | B_y | Result x | Result y | Magnitude | Angle (the results are the student's) */
    vectors: { demo: 'Vectors', cols: ['trial', 'setup', 'A_x', 'A_y', 'B_x', 'B_y', null, null, null, null] },
    /* Trial | Wheel | Start | Tilt (°) | Spin (rpm) | d (m) | P (s) | Ω (rad/s) | 1/ω_s (s) */
    gyroscope: { demo: 'Gyroscope Precession', cols: ['row', 'wheel', 'start', 'tilt_deg', 'spin_rpm', 'd_m', 'P_s', 'Omega_rad_per_s', 'inv_spin_s'] },
    /* Trial | Setup | r (m) | μs | θ (°) | tan θ | m (kg) | v (m/s) | v² (m²/s²) | Outcome */
    'circular-motion': { demo: 'Circular Motion', cols: ['row', 'setup', 'r_m', 'mu_s', 'bank_deg', 'tan_theta', 'm_kg', 'v_m_s', 'v2_m2_s2', 'outcome'] },
    /* Trial | Gravity | m_dry (kg) | m_fuel (kg) | u (m/s) | Burn rate (kg/s) | Burn time (s) | ln(m0/m_dry) | Lift off at (s) | v at cutoff (m/s) | Height at cutoff (m) */
    rocket: { demo: 'Rocket Propulsion', cols: ['row', 'gravity', 'm_dry_kg', 'm_fuel_kg', 'u_m_s', 'b_kg_s', 't_burn_s', 'ln_m0_over_mdry', 't_liftoff_s', 'v_cutoff_m_s', 'y_cutoff_m'] },
    viscometer: { demo: 'Falling Ball Viscometer', cols: ['row', (r) => [r.liquid, r.ball].filter(Boolean).join(' / '), (r) => [r.rho_liquid_kg_m3, r.rho_ball_kg_m3].filter(Boolean).join(' / '), 'tube_D_mm', 'd_mm', 't_s', 'v_m_per_s', null, null, null] },
    /* Trial | Track | v (m/s) | u (m/s) | a (m/s²) | θ (°) | Time in the air t (s) | Ball moves (m) | Cart moves (m) | Δx (cm) | Lands */
    'relative-motion': { demo: 'Ball Launched from a Moving Cart', cols: ['row', 'track', 'v_m_s', 'u_m_s', 'a_cart_m_s2', 'incline_deg', 't_air_s', 'ball_moves_m', 'cart_moves_m', 'dx_cm', 'lands'] },
    /* Reading | Stage of the ride | m (kg) | a, up + (m/s²) | v, up + (m/s) | N (N) | Scale reading R (kg) */
    'apparent-weight': { demo: 'Elevator: Apparent Weight', cols: ['row', 'stage', 'm_kg', 'a_m_s2', 'v_m_s', 'N_N', 'scale_kg'] },
    /* Reading | Setup and masses | f | t (s) | CM x (m) | CM y (m) | Unexploded x (m) | Unexploded y (m) | Walked (m) | Boat moved (m) */
    'center-of-mass': { demo: 'Center of Mass', cols: ['row', (r) => (r.masses ? `${r.setup}: ${r.masses}` : r.setup), 'f', 't_s', 'x_cm_m', 'y_cm_m', 'x_whole_m', 'y_whole_m', 'walked_m', 'boat_m'] },
    /* Trial | Setup | Load position x (m) | Cable height h (m) | Cable angle θ (°) | 1/sin θ | F₁ (N) | F₂ (N) | T (N) | H_x (N) | H_y (N) */
    'static-equilibrium': { demo: 'Static Equilibrium', cols: ['row',
      (r) => (r.setup === 'plank' ? `plank${r.tips ? ', ' + r.tips : ''}` : r.setup === 'sign' ? 'sign'
        : r.setup === 'ladder' ? `ladder at ${r.theta_deg}°, person ${r.f_up} of the way up: ${r.slips}`
        : `seesaw: ${r.m1_kg} kg at ${r.x1_m} m, ${r.m2_kg} kg at ${r.x2_m} m`),
      'x_m', 'h_m', (r) => (r.setup === 'sign' ? r.theta_deg : ''), null, 'F1_N', 'F2_N', 'T_N', 'Hx_N', 'Hy_N'] },
    /* Reading | S (m) | y_A (m) | y_B (m) | Sag d (m) | H (N) | T_A (N) | T_B (N) | 1/d | y_A − y_B | T_A − T_B */
    catenary: { demo: 'Hanging Chains and Arches', cols: [(r) => `${r.row}${r.shape === 'arch' ? ', arch' : ''}`,
      'S_m', 'yA_m', 'yB_m', 'sag_m', 'H_N', 'TA_N', 'TB_N', null, null, null] },
    /* Trial | Start | L (m) | Measured period T (s) | 1/L | ω² | log₁₀ δ | Time to separate t_d (s) */
    'double-pendulum': { demo: 'Pendulums', cols: ['row',
      (r) => (r.start === 'simple pendulum' ? `simple pendulum, θ₀ = ${r.theta1_0_deg}°` : `${r.start}, θ₁ = ${r.theta1_0_deg}°, θ₂ = ${r.theta2_0_deg}°`
        + (+r.m1_kg !== 1 || +r.m2_kg !== 1 ? `, m₁ = ${r.m1_kg} kg, m₂ = ${r.m2_kg} kg` : '') + (+r.copies > 1 ? `, ${r.copies} copies` : '')),
      (r) => (r.L2_m === '' || r.L2_m == null || +r.L2_m === +r.L1_m ? r.L1_m : `${r.L1_m} and ${r.L2_m}`), 'T_s', null, null, 'log10_delta', 't_sep_s'] },
  };
  /* ==PHYSICS II START== Physics II worksheets (physics-2.html) and their demo column maps, kept in one block. */
  const PHYSICS_II = ['ac-circuits', 'capacitors', 'capacitors-spheres', 'coulomb-sandbox', 'coulomb-sandbox-energy', 'dc-circuits', 'faraday', 'faraday-mutual-induction', 'gauss-law', 'magnetic-force', 'magnetic-force-hall', 'rc-circuits',
    'resistivity', 'rlc-transients', 'wire-force',
    'meter-loading' /* real meters in Circuits, 2026-11-16 */,
    'string-density' /* first PHYS 202 lab */, 'polarization', 'standing-waves',
    /* Physics II demos with the shared Readings section (tools/readings_panel.py) */
    'household-wiring', 'van-de-graaff', 'ink-jet-printer', 'precipitator' /* the last three: Electrostatics at Work */,
    'magnetism-in-matter', 'induced-electric-field', 'induction-at-work', 'magnets-oersted', 'huygens', 'dispersion', 'the-eye',
    'induction' /* Charging by Induction, 2026-10-24 */,
    'neutral-attraction' /* Attracting a neutral insulator setup of Charging by Induction, 2026-10-24 */,
    'camera' /* Camera mode of The Eye, 2026-10-24 */,
    'eddy-currents' /* Eddy Currents: Magnet in a Pipe, 2026-10-24 */,
    'michelson' /* Michelson Interferometer, 2026-10-24 */,
    'transformers', 'displacement-current' /* 2026-10-24 */,
    'resolution' /* Circular Apertures and Resolution, 2026-10-24 */,
    'holography' /* Holography, 2026-10-24 */,
    'thin-films', 'electron-diffraction', 'x-ray-diffraction' /* the last two: Electron Diffraction demo */, 'em-waves' /* 2026-10-24 */,
    'double-slit', 'diffraction-grating', 'single-slit' /* the last two: Diffraction Grating demo (grating, Single slit aperture), 2026-10-24 */,
    'junction-transistor' /* Circuits demo, diode and transistor, 2026-10-24 */,
    'ac-reactance', 'ac-power' /* Circuits demo, AC mode, Vol. 2 §§15.1, 15.2 and 15.4, 2026-10-24 */,
    'straight-wire-fields', 'straight-wire-fields-ampere', 'loops-solenoids' /* Magnetic Fields of Currents, 2026-10-24; Ampère's law split off 2026-11-16 */,
    'mirrors-refraction', 'lenses-instruments', 'lenses-instruments-scopes' /* Optics Bench, 2026-10-24; split 2026-11-16 */,
    'ripple-tank' /* Ripple Tank, 2026-10-25 */,
    'current-sheet' /* Current in a sheet view of Resistivity of a Wire, 2026-10-31 */];
  ENABLED.push(...PHYSICS_II);
  /* Helpers for the Physics II maps. parts: the part values a Circuits row carries (R1_ohm, C1_F, L1_H, B1_emf_V, B1_r_ohm, S1_state),
     optionally only those whose column matches a pattern. pick: the first column matching a pattern that has a value in this row
     (the Circuits channel columns are named after the parts, V_C1_V, I_L1_A, ...). Faraday values are rounded to 6 significant
     figures, as the demo's notebook shows them; everything else is the demo's text as exported. */
  const PART_UNIT = { ohm: 'Ω', F: 'F', H: 'H', emf_V: 'V' };
  const parts = (r, only) => Object.keys(r).map((k) => /^([A-Za-z]+\d+)_(r_ohm|emf_V|ohm|F|H|state)$/.exec(k))
    .filter((x) => x && r[x[0]] !== '' && r[x[0]] != null && (!only || only.test(x[0])))
    .map(([k, n, u]) => (u === 'state' ? `${n} ${r[k]}` : u === 'r_ohm' ? `${n} r = ${r[k]} Ω` : `${n} = ${r[k]} ${PART_UNIT[u]}`)).join(', ');
  const ohms = (R) => (R >= 1e6 ? +(R / 1e6).toPrecision(4) + ' MΩ' : R >= 1e3 ? +(R / 1e3).toPrecision(4) + ' kΩ' : R + ' Ω');
  const pick = (re) => (r) => { const k = Object.keys(r).find((c) => re.test(c) && r[c] !== '' && r[c] != null); return k ? r[k] : ''; };
  const json = (t) => { try { return JSON.parse(t) || {}; } catch (_) { return {}; } };
  const FD_MODE = { magnet: 'magnet and coil', gen: 'generator', coils: 'two coils', rails: 'sliding bar', self: 'self inductance' };
  Object.assign(FROM_DEMO, {
    'dc-circuits': { demo: 'Circuits', cols: [(r) => [r.reading, r.setup, parts(r)].filter(Boolean).join(', '), 'meter', 'I_A', 'V_V', null, null, null] },
    /* Reading | R1 | R2 | voltmeter R_m | V_out | ammeter R_m | A1 | V_out low by (typed); a meter with Real meter unticked has no
       _Rm_ohm column, so its resistance reads "ideal" */
    'meter-loading': { demo: 'Circuits', cols: ['row', 'R1_ohm', 'R2_ohm', (r) => (r.V_out_Rm_ohm !== '' && r.V_out_Rm_ohm != null ? r.V_out_Rm_ohm : 'ideal'), 'V_V_out_V',
      (r) => (r.A1_Rm_ohm !== '' && r.A1_Rm_ohm != null ? r.A1_Rm_ohm : 'ideal'), 'I_A1_A', null] },
    'rc-circuits': { demo: 'Circuits', cols: ['t_s', pick(/^V_C\d+_V$/), pick(/^I_.+_A$/), 'W_sources_J', 'U_C_J', 'heat_J', null] },
    'rlc-transients': { demo: 'Circuits', cols: [(r) => [r.row, r.setup, parts(r, /_ohm$/)].filter(Boolean).join(', '), 't_s', pick(/^V_C\d+_V$/), pick(/^I_L\d+_A$/), 'U_C_J', 'U_L_J', 'heat_J'] },
    'ac-circuits': { demo: 'Circuits', cols: [(r) => [r.row, parts(r)].filter(Boolean).join(', '), 'f_Hz', 'V0_peak_V', 'Irms_A', 'phase_deg', 'P_avg_W'] },
    /* Reading and parts | f | V_rms | I_rms | Phase | 1/f (typed) | X = V_rms/I_rms (typed) */
    'ac-reactance': { demo: 'Circuits', cols: [(r) => [r.row, parts(r)].filter(Boolean).join(', '), 'f_Hz', 'Vrms_source_V', 'Irms_A', 'phase_deg', null, null] },
    /* Reading and parts | f | V_rms | I_rms | Phase | P_ave | C switched in (typed) | I_rms sin φ (typed) */
    'ac-power': { demo: 'Circuits', cols: [(r) => [r.row, parts(r)].filter(Boolean).join(', '), 'f_Hz', 'Vrms_source_V', 'Irms_A', 'phase_deg', 'P_avg_W', null, null] },
    /* Reading | Setup and parts | A1 current (A) | A2 current (A) | Voltmeter (V) | ln(I_A1 / 1 A) (typed) | A2/A1 (typed). One row per
       reading; the part columns here have names such as R_B_ohm and Q1_beta, which parts() does not match. */
    'junction-transistor': { demo: 'Circuits', cols: ['row', (r) => [r.setup, Object.keys(r).map((k) => /^(.+)_(ohm|emf_V|beta)$/.exec(k)).filter((x) => x && r[x[0]] !== '' && r[x[0]] != null)
      .map(([k, n, u]) => (u === 'beta' ? `${n} β = ${r[k]}` : u === 'ohm' ? `${n} = ${ohms(+r[k])}` : `${n} = ${r[k]} ${PART_UNIT[u]}`)).join(', ')].filter(Boolean).join(', '), 'I_A1_A', 'I_A2_A', pick(/^V_.+_V$/), null, null] },
    capacitors: { demo: 'Capacitors and Dielectrics', cols: [(r) => [r.row, r.preset, r.battery && String(r.preset).indexOf(r.battery) < 0 ? r.battery : ''].filter(Boolean).join(', '), 'd_m', 'A_m2', 'insertion_fraction', 'C_F', 'Q_C', 'V_volts', 'U_J', null] },
    /* the Spheres table (a spherical capacitor series or the Sparks in air breakdown series): Reading and material | a | b | C |
       Voltage at the last spark | 1/a − 1/b, a(b − a)/b and 1/C (typed) */
    'capacitors-spheres': { demo: 'Capacitors and Dielectrics', cols: [(r) => [r.row, r.material].filter(Boolean).join(', '), 'a_m', 'b_m', 'C_F', 'V_last_spark_volts', null, null, null] },
    'coulomb-sandbox': { demo: 'Coulomb Sandbox', cols: [(r, h) => [r.row, h['config ' + r.config], h['config ' + r.config + ' charges']].filter(Boolean).join(', '),
      'x_m', 'y_m', null, 'V_volts', 'E_V_per_m', 'E_direction_deg'] },
    'coulomb-sandbox-energy': { demo: 'Coulomb Sandbox', cols: [(r, h) => [r.row, h['config ' + r.config], h['config ' + r.config + ' charges']].filter(Boolean).join(', '),
      'x_m', 'y_m', null, 'V_volts', 'E_V_per_m', 'E_direction_deg'] },
    faraday: { demo: "Faraday's Law", cols: [(r) => [r.run ? 'run ' + r.run : '', FD_MODE[r.mode] || r.mode, r.N ? 'N = ' + r.N : '', r.R_ohm ? `R = ${sig(r.R_ohm)} Ω` : ''].filter(Boolean).join(', '),
      (r) => sig(r.t_s), (r) => sig(r.flux_Wb), (r) => sig(r.interval_EMF_V), (r) => sig(r.interval_I_A), (r) => sig(r.primary_I1_A),
      (r) => { const o = json(r.settings_SI_json); return o.speed_m_s != null ? `v = ${o.speed_m_s} m/s` : o.omega_rad_s != null ? `ω = ${sig(o.omega_rad_s)} rad/s` : o.f_Hz != null ? `f = ${sig(o.f_Hz)} Hz` : ''; }] },
    'faraday-mutual-induction': { demo: "Faraday's Law", cols: [(r) => [r.run ? 'run ' + r.run : '', FD_MODE[r.mode] || r.mode, r.N ? 'N = ' + r.N : '', r.R_ohm ? `R = ${sig(r.R_ohm)} Ω` : ''].filter(Boolean).join(', '),
      (r) => sig(r.t_s), (r) => sig(r.flux_Wb), (r) => sig(r.interval_EMF_V), (r) => sig(r.interval_I_A), (r) => sig(r.primary_I1_A),
      (r) => { const o = json(r.settings_SI_json); return o.speed_m_s != null ? `v = ${o.speed_m_s} m/s` : o.omega_rad_s != null ? `ω = ${sig(o.omega_rad_s)} rad/s` : o.f_Hz != null ? `f = ${sig(o.f_Hz)} Hz` : ''; }] },
    /* flux rows (Any surface) and, since 2026-11-16, Symmetry rows (they carry distribution, r_m and E from Gauss's law) */
    'gauss-law': { demo: "Gauss's Law", cols: [
      (r) => (r.distribution ? `${r.row}, ${r.distribution}, ${r.parameters}` : [r.row, r.surface, r.radius_m && `R = ${r.radius_m} m`, r.width_x_m && `width ${r.width_x_m} m`, r.height_y_m && `height ${r.height_y_m} m`,
        r.depth_z_m && `depth ${r.depth_z_m} m`, `center (${r.center_x_m}, ${r.center_y_m}) m`].filter(Boolean).join(', ')),
      (r) => (r.distribution ? `r = ${r.r_m} m` : String(r.charges_q_C_x_m_y_m || '').split(';').map((c) => c.trim().split(/\s+/)).filter((c) => c.length === 3).map(([q, x, y]) => `q = ${q} C at (${x}, ${y}) m`).join('; ')),
      (r) => (r.distribution && r.Q_enc_C === '' ? 'no single value (on the charged surface)' : r.Q_enc_C), (r) => (r.distribution ? '' : r.flux_numerical_N_m2_per_C), 'flux_predicted_Q_enc_over_eps0_N_m2_per_C',
      (r) => (!r.distribution ? '' : r.E_N_per_C !== '' ? r.E_N_per_C : `${r.E_inside_limit_N_per_C} just inside, ${r.E_outside_limit_N_per_C} just outside`),
      (r) => (r.distribution ? 'exact, from symmetry' : `${r.tolerance_met === 'yes' ? 'tolerance met' : 'tolerance not met'}, ${r.field_evaluations} evaluations`)] },
    /* Orbits: Run/sample | v or I | B | r or t | Turns | Elapsed time | T or V_H. Hall effect series (rows with a sample) fill the same
       table with I, signed B_z, the thickness and V_H; magnetic bottle series go to Table 2: Run | α | B₀ | Escaped or trapped |
       Turning points | Bounce period | μ now against the start */
    'magnetic-force': { demo: 'Charges in Magnetic Fields', cols: [both('row', 'particle', 'sample'), (r) => (r.sample ? r.I_A : r.v_perp_m_per_s),
      (r) => (r.sample ? r.Bz_tesla : r.B_tesla !== '' && r.B_tesla != null ? `${r.B_tesla} T${r.B_direction ? ', ' + r.B_direction : ''}` : ''),
      (r) => (r.sample ? r.thickness_m : r.r_measured_m), 'turns_timed', 'timer_s', (r) => (r.sample ? r.V_H_volts : r.T_measured_s)],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.pitch_angle_deg !== '' && r.pitch_angle_deg != null),
        cols: ['row', 'pitch_angle_deg', 'B0_tesla', 'result', 'turning_points', 'bounce_period_s', 'mu_over_mu_start'] }] },
    /* split from magnetic-force 2026-11-16: Hall strip series, Sample | I | B_z | Thickness | Turns | Elapsed time | V_H */
    'magnetic-force-hall': { demo: 'Charges in Magnetic Fields', cols: [both('row', 'particle', 'sample'), (r) => (r.sample ? r.I_A : r.v_perp_m_per_s),
      (r) => (r.sample ? r.Bz_tesla : r.B_tesla !== '' && r.B_tesla != null ? `${r.B_tesla} T${r.B_direction ? ', ' + r.B_direction : ''}` : ''),
      (r) => (r.sample ? r.thickness_m : r.r_measured_m), 'turns_timed', 'timer_s', (r) => (r.sample ? r.V_H_volts : r.T_measured_s)] },
    resistivity: { demo: 'Resistivity of a Wire', cols: ['row', 'material', 'd_mm', 'T_C', 'L_m', 'I_A', 'V_V', 'R_ohm'] },
    /* Reading | Layout | x (cm) | y (cm) | Potential V (V) | Field E (V/m) | Current I (A); a series of Strip L by W readings goes to the
       Resistance table: Reading | L (cm) | W (cm) | Battery V (V) | Current I (A) | R = V/I | L/W (the last two typed) */
    'current-sheet': { demo: 'Resistivity of a Wire (Current in a sheet)', cols: ['row', 'layout', 'x_cm', 'y_cm', 'V_probe_V', 'E_V_per_m', 'I_A'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.layout === 'strip'), cols: ['row', 'L_cm', 'W_cm', 'V_battery_V', 'I_A', null, null] }] },
    'wire-force': { demo: 'Force on a Current', cols: ['row', 'I_A', 'L_cm', 'theta_deg', 'dm_g', 'F_N', null, null] },
    'string-density': { demo: 'Linear Density of a String', cols: ['row', '#string', 'L_m', 'm_kg', 'T_N', 'n', 'inv_n2', 'f_Hz'] },
    /* Trial | Setup | Rod charge (nC) | d (cm) | Radius of B (cm) | Gap (cm) | Connections | Q_A (nC) | Q_B (nC) | R/(R + d) */
    /* Charge and distance: Reading | Ball | q | Gap s | Balance reading | F | D | q² | ln D | ln F. A series with more than one ball (Part 3)
       goes to the second table: Reading | Ball | q | Gap s | Balance reading | F | κ | (κ − 1)/(κ + 2) */
    'neutral-attraction': { demo: 'Charging by Induction (Attracting a neutral insulator)', cols: ['row', 'ball', 'q_rod_nC', 'gap_cm', 'balance_mg', null, null, null, null, null],
      alt: [{ table: 1, when: (rows) => new Set(rows.map((r) => r.ball)).size > 1, cols: ['row', 'ball', 'q_rod_nC', 'gap_cm', 'balance_mg', null, null, null] }] },
    induction: { demo: 'Charging by Induction', cols: ['row', (r) => `${r.setup}, rod ${r.rod}`, 'q_rod_nC', 'd_cm', 'rB_cm', 'gap_cm', 'connections', 'QA_nC', 'QB_nC', 'R_over_R_plus_d'] },
    /* Reading | Setup | λ₀ (nm) | Thickness t (nm) | Reflectance R (%) | Probe x (mm) | Order m (typed) */
    'thin-films': { demo: 'Thin Film Interference', cols: ['row', (r) => `${r.view}, n ${r.n1} / ${r.nf} / ${r.n2}${+r.theta_deg ? `, θ₁ = ${r.theta_deg}°` : ''}${r.h_um ? `, spacer ${r.h_um} µm` : ''}${r.lens_R_m ? `, lens R = ${r.lens_R_m} m` : ''}`,
      'lambda_nm', 't_nm', 'R_pct', (r) => r.x_mm || r.r_mm || '', null] },
    /* Reading | Tool | Meter reading V (kV) | Wavelength λ (pm) | D₁ (mm) | D₂ (mm) */
    /* Reading | Tool | V | D₁ | D₂ | λ₁, λ₂, 1/√V (typed). The demo's λ from the meter is left out: the worksheet measures λ (Steve 2026-11-10) */
    'electron-diffraction': { demo: 'Electron Diffraction', cols: [(r) => (r.simulated === 'yes' ? `${r.row} (simulated)` : r.row), (r) => (r.tool === 'arc' ? 'ruler (arc)' : 'caliper (chord)'), 'meter_kV', 'D1_mm', 'D2_mm', null, null, null] },
    /* Reading | Tube and crystal | Crystal angle θ (°) | Count rate (1/s) | Line, Order m, sin θ (typed) */
    'x-ray-diffraction': { demo: 'Electron Diffraction (X-ray Bragg spectrometer)', cols: ['row', (r) => `${r.tube} tube, ${r.crystal} crystal`, 'theta_deg', 'rate_per_s', null, null, null] },
    /* Reading | f (Hz) | E₀ (V/m) | B₀ (T) | E₀² (typed) | I (W/m²) | pressure absorbed (Pa) | pressure reflected (Pa) */
    /* Part 5, In a plane (2026-10-31): a series of In a plane readings goes to the In a plane table:
       Reading | Setup | E direction | Periods run | r (λ) | ⟨E²⟩ | r⟨E²⟩ */
    'em-waves': { demo: 'Electromagnetic Waves', cols: [both('row', 'setup'), 'f_Hz', 'E0_V_per_m', 'B0_T', null, 'I_W_per_m2', 'p_abs_Pa', 'p_refl_Pa'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => /^in a plane/.test(r.setup || '')), cols: ['row', (r) => String(r.setup).replace(/^in a plane: /, ''), 'E_dir', 'periods', 'r_lambda', 'E2_avg', 'rE2'] }] },
    /* Trial | Setup | Hot current (A) | Neutral current (A) | Ground current (A) | Current through the person (mA) | Outlet voltage (V) | Power (W) | Wire heat (W/m) | Protection */
    'household-wiring': { demo: 'Household Wiring', cols: ['row', 'setup', 'I_hot_A', 'I_neutral_A', 'I_ground_A', 'I_body_mA', 'V_outlet_V', 'P_W', 'heat_W_per_m', 'protection'] },
    /* Trial | Dome radius R (cm) | Belt current I (μA) | Capacitance C (pF) | Highest voltage (kV) | Time to spark (s) | Spark energy (J) | Sparks counted | Running time (s) */
    'van-de-graaff': { demo: 'Electrostatics at Work', cols: ['row', 'R_cm', 'I_uA', 'C_pF', 'Vmax_kV', 't_spark_s', 'E_spark_J', 'sparks', 'run_s'] },
    /* Trial | Drop diameter (μm) | Drop speed v (m/s) | Charge q (pC) | Plate voltage V (V) | Drop mass (ng) | Height on the paper y (mm) | Gravity's part (μm) */
    'ink-jet-printer': { demo: 'Electrostatics at Work', cols: ['row', 'd_um', 'v_m_s', 'q_pC', 'V_plates_V', 'm_ng', 'y_paper_mm', 'y_grav_um'] },
    /* Trial | Particle diameter (μm) | Particles | Field (kV/cm) | Gas speed u (m/s) | Plate length L (m) | Drift speed w (cm/s) | Predicted efficiency (%) | Caught | Through | Measured efficiency (%) */
    precipitator: { demo: 'Electrostatics at Work', cols: ['row', 'dp_um', 'particles', 'E_kV_cm', 'u_m_s', 'L_m', 'w_cm_s', 'eff_pred_pct', 'caught', 'through', 'eff_meas_pct'] },
    /* Trial | Core | Turns per cm | Current I (A) | B₀ (T) | B (T) | B − B₀ (T) | Notes */
    'magnetism-in-matter': { demo: 'Magnetism in Matter', cols: ['row', 'material', 'n_per_cm', 'I_A', 'B0_T', 'B_T', 'Bm_T', 'notes'] },
    /* Trial | Current | Time t (ms) | dB/dt (T/s) | Path radius (cm) | Center from the axis (cm) | Flux Φ (Wb) | −dΦ/dt (V) | ∮E·dl (V) | E on the path (V/m) */
    'induced-electric-field': { demo: 'Induced Electric Fields', cols: ['row', 'current', 't_ms', 'dBdt_T_s', 'path_r_cm', 'path_d_cm', 'Phi_Wb', 'emf_V', 'circ_V', 'E_V_per_m'] },
    'induction-at-work': { demo: 'Induction at Work', cols: ['row', 'f_Hz', 'stroke_cm', 'C_F', 'light', 't_s', 'emf_peak_V', 'Vc_V', 'E_hand_J', 'E_cap_J', 'E_heat_J', 'E_diode_J', 'E_led_J'] },
    'magnets-oersted': { demo: 'Magnetic Fields of Currents', cols: ['row', 'experiment', 'gap_cm', 'facing', 'force', 'F_rel', 'I_A', 'h_cm', 'BE_uT', 'Bw_uT', 'angle_deg', 'tan', null] },
    /* Trial | Setup | I₁ | I₂ | d | Probe (x, y) | r | B | Direction | F/L on wire 1 | 1/r, 1/d (typed) */
    'straight-wire-fields': { demo: 'Magnetic Fields of Currents', cols: ['row', 'setup', 'I1_A', 'I2_A', 'd_cm', 'probe_cm', 'r_cm', 'B_uT', 'dir_deg', 'F_uN_m', null, null] },
    /* Trial | Setup | I₁ | I₂ | Amperian loop | Current through it | Circulation */
    'straight-wire-fields-ampere': { demo: 'Magnetic Fields of Currents', cols: ['row', 'setup', 'I1_A', 'I2_A', 'loop', 'Ienc_A', 'circ_uTm'] },
    /* Trial | Setup | N | L | R | I | z | Distance from the axis | B along, B away from the axis | B at the center | B at an end | 1/R, n (typed) */
    /* Part 6, Electromagnet (2026-10-31): a series of readings all with the iron core goes to the Electromagnet table:
       Trial | N | L | R | I | L/2R | N_d | Field at the center | Gain | 1/N_d, field without the core (typed) */
    'loops-solenoids': { demo: 'Magnetic Fields of Currents', cols: ['row', 'setup', 'N', 'L_cm', 'R_cm', 'I_A', 'z_cm', 'rho_cm', 'Bz_uT', 'Brho_uT', 'Bc_uT', 'Bend_uT', null, null] },
    'huygens': { demo: "Huygens's Principle", cols: ['row', 'view', 'medium1', 'n1', 'medium2', 'n2', 'L_m', 't_ns', 'th1_deg', 'th2_deg', 's1v1', 's2v2', 'a_lambda', 'dark_deg'] },
    dispersion: { demo: 'Optics Bench', cols: ['row', 'element', 'material', 'lam_nm', 'n', 'dev_deg', null] },
    /* Trial | Element | n₁ | n₂ | R (cm) | f (cm) | dₒ (cm) | dᵢ (cm) | m | Image | 1/dₒ, 1/dᵢ (typed) */
    'mirrors-refraction': { demo: 'Optics Bench', cols: ['row', 'element', 'n1', 'n2', 'R_cm', 'f_cm', 'do_cm', 'di_cm', 'm', 'image', null, null] },
    /* Trial | Setup | f or objective f (cm) | Eyepiece f (cm) | Separation (cm) | dₒ (cm) | dᵢ (cm) | m | M | Image | 1/dₒ, 1/dᵢ (typed) */
    /* Part 7 (2026-10-31): a series of shape readings goes to the Depth table:
       Trial | Setup | Near end dₒ | Far end dₒ | Object depth | Image depth | Depth ratio | m₁ | m₂ | m₁m₂ | Height ratio */
    'lenses-instruments': { demo: 'Optics Bench', cols: ['row', 'setup', 'f_cm', 'f_eye_cm', 'sep_cm', 'do_cm', 'di_cm', 'm', 'M', 'image', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => /^Shape/.test(r.setup || '')), cols: ['row', (r) => `${r.setup}, f = ${r.f_cm} cm`, 'do1_cm', 'do2_cm', 'depth_obj_cm', 'depth_img_cm', 'ratio', 'm1', 'm2', 'm1m2', 'h_ratio'] }] },
    /* split from lenses-instruments 2026-11-16: Trial | Setup | f or objective f | Eyepiece f | Separation | dₒ | dᵢ | m | M | Image */
    'lenses-instruments-scopes': { demo: 'Optics Bench', cols: ['row', 'setup', 'f_cm', 'f_eye_cm', 'sep_cm', 'do_cm', 'di_cm', 'm', 'M', 'image'] },
    /* Reading | Camera | N | d (cm) | d_s (mm) | Blur (µm) | Blur (pixels) | 1/d | 1/d_s | d_i (the last three are the student's) */
    camera: { demo: 'The Eye (Camera)', cols: ['row', 'camera', 'N', 'd_cm', 'ds_mm', 'blur_um', 'blur_px', null, null, null, null] },
    'the-eye': { demo: 'The Eye', cols: ['row', 'eye', 'glasses_D', 'd_cm', 'seen', 'blur_mm', 'NP_cm', 'FP_cm', 'P_D', 'di_cm', 'rx_far_D', 'rx_near_D', null] },
    /* Reading | Setup | λ (nm) | D (mm) | Screen distance L (m) | Cursor x (mm) | Separation Δθ (µrad) | Intensity at the cursor I/I₀ | θ₁ = x/L (µrad) | λ/D (µrad) | 1/D (1/mm) */
    resolution: { demo: 'Circular Apertures and Resolution', cols: ['row', 'setup', 'lam_nm', 'D_mm', 'L_m', 'x_mm', 'sep_urad', 'I_rel', null, null, null] },
    /* Reading | λ (nm) | a (mm) | d (mm) | L (m) | Hits | Cursor B − A (mm) | Spacings n, Δy, 1/d, λL/d (typed) */
    'double-slit': { demo: 'Double Slit', cols: ['row', 'lam_nm', 'a_mm', 'd_mm', 'L_m', 'hits', 'BA_mm', null, null, null, null] },
    /* Reading | Source | λ (nm) | Lines per mm | Order m | L (m) | y (cm) | sin θ, mλ (typed) */
    'diffraction-grating': { demo: 'Diffraction Grating', cols: ['row', 'source', 'lam_nm', 'lines_per_mm', 'm', 'L_m', 'y_cm', null, null] },
    /* Reading | λ (nm) | a (µm) | L (m) | Dark fringe m | y (cm) | I/I₀ at B | sin θ, 1/a, β, (sin β/β)² (typed) */
    'single-slit': { demo: 'Diffraction Grating (single slit)', cols: ['row', 'lam_nm', 'a_um', 'L_m', 'm', 'y_cm', 'I_rel', null, null, null] },
    /* Trial | View | Light in | Elements | θ (°) | I/I₀ after each element | I/I₀ out | Light out | θᵢ (°) | n₁ | n₂ | R_s | R_p | R */
    polarization: { demo: 'Polarization', cols: ['row', 'view', 'light_in', 'elements', 'theta_deg', 'I_each', 'I_out', 'light_out', 'thi_deg', 'n1', 'n2', 'Rs', 'Rp', 'R'] },
    /* Scan | Harmonic n | f (Hz) | Amplitude (mm) | L (m) | T (N) | μ (g/m); the harmonic number of a driven peak is the student's */
    'standing-waves': { demo: 'Standing Waves', cols: [both('row', 'mode'), 'n', 'f_Hz', 'amp_mm', 'L_m', 'T_N', 'mu_g_per_m'] },
    /* Reading | Setup | λ₁ (nm) | Angle between the beams θ (°) | Fringe periods N | Span Δx (μm) | d (μm) | 1/sin(θ/2) | λ₂ (nm) | Image beam angle (°) | sin of it | Sharpest image z (mm) | 1/λ₂ (1/μm) */
    holography: { demo: 'Holography', cols: ['row', (r) => `${String(r.object).replace('plane wave at ', 'plane ').replace(', middle at', ', middle')}, ref ${r.thr_deg}°${r.view === 'reconstruct' ? `, lit ${r.thi_deg}°` : ''}`.replace(/-/g, '−'),
      'lam1_nm', 'angle_between_deg', 'N_periods', 'span_um', null, null, 'lam2_nm', (r) => (r.view === 'reconstruct' && r.object && /plane/.test(r.object) ? r.det_deg : ''), null,
      (r) => (r.view === 'reconstruct' && r.object && !/plane/.test(r.object) ? r.z_screen_mm : ''), null] },
    /* Reading | Setup | f (Hz) | Water depth (mm) | Line length L (mm) | Line angle θ (°) | Amplitude at B (mm) | Wavelengths counted N (typed) */
    'ripple-tank': { demo: 'Ripple Tank', cols: ['row', 'setup', 'f_Hz', 'depth_mm', 'L_mm', 'angle_deg', 'amp_mm', null] },
    /* Trial | Pipe | T (°C) | m (A·m²) | m² (typed) | w (mm) | σ (MS/m) | Fall time t (s) */
    'eddy-currents': { demo: 'Eddy Currents: Magnet in a Pipe', cols: ['row', 'pipe', 'T_C', 'm_A_m2', null, 'w_mm', 'sigma_MS_m', 't_s'] },
    /* Reading | Light source | Micrometer reading (μm) | Mirror displacement Δd (μm, typed) | Cell pressure P (kPa) | Fringe count N */
    michelson: { demo: 'Michelson Interferometer', cols: ['row', 'source', 'reading_um', null, 'P_kPa', 'N'] },
    /* Reading | Setup | N_P | N_S | V_P (V) | V_S (V) | I_P (A) | I_S (A) | Load or line R (Ω) | Power in (W) | Power out (W) | Line loss (W) | 1/V_S² (typed) */
    transformers: { demo: 'Transformers', cols: ['row', (r) => (r.view === 'power line' ? 'power line' : [r.model, r.k !== '' && r.k != null ? `k = ${r.k}` : '', `${r.f_Hz} Hz`, `${r.core} core`].filter(Boolean).join(', ')),
      'Np', 'Ns', 'Vp_V', 'Vs_V', 'Ip_A', 'Is_A', 'R_ohm', 'Pin_W', 'Pout_W', 'P_loss_W', null, null] },
    /* Reading | t (µs) | I (µA) | E (V/m) | r (cm) | Where | Surface | I_c (µA) | I_d (µA) | B (pT) | 2πrB (T·m) | 1/r (1/m) (typed) */
    'displacement-current': { demo: 'Displacement Current', cols: ['row', 't_us', 'I_uA', 'E_V_per_m', 'r_cm', 'where', 'surface', 'Ic_uA', 'Id_uA', 'B_pT', 'circ_T_m', null] },
  });
  /* ==PHYSICS II END== */
  /* ==ACOUSTICS START== Acoustics worksheets (acoustics.html) and their demo column maps. */
  const ACOUSTICS = ['resonators', 'timbre', 'acoustic-levitation', 'chladni', 'doppler',
    'sound-waves', 'kundts-tube', 'wave-power', 'two-speaker', 'ultrasound', 'sound-intensity',
    'room-acoustics' /* Room Acoustics demo, Reverberation time */, 'anechoic-chamber' /* Room Acoustics demo, Level against distance */,
    'sampling-aliasing' /* Timbre and Harmonics demo, Sampling and aliasing section, 2026-11-16 */,
    'faraday-waves' /* Chladni Plates demo, Vibrating: Liquid layer, 2026-11-19 */,
    'hearing' /* Hearing and the Ear demo: place on the cochlea, phons against dB, the preset audiograms, 2026-11-19 */];
  ENABLED.push(...ACOUSTICS);
  /* Room Acoustics rows: the walls (and the floor, unless the room is lined with wedges) in words */
  const roomWalls = (r) => (r.walls === 'panels' ? `${r.panels_n} ${r.panel_material} panels` : r.walls === 'wedges' ? `wedges ${r.wedge_depth_m} m deep` : 'hard walls')
    + (r.floor && r.floor !== 'wedges' ? `, ${r.floor} floor` : '');
  Object.assign(FROM_DEMO, {
    resonators: { demo: 'Resonators', cols: ['f_Hz', 'k', null, null, 'L_read_cm', 'spacing_cm', 'x_(2k-1)/4f_ms'] },
    timbre: { demo: 'Timbre and Harmonics', cols: [(r) => `run ${r.run}, ${r.preset}`, 'n', 'f_Hz', 'rel_amplitude', 'level_dB', 'phase_deg', 'notes'] },
    /* Run | f_s (Hz) | N | Window | Peak frequency (Hz) | Peak level (dB) | Bins within 40 dB | Noise floor (dB) */
    'sampling-aliasing': { demo: 'Timbre and Harmonics', cols: [(r) => `${r.run}, ${r.setup}`, 'fs_Hz', 'N', 'window', 'f_peak_Hz', 'peak_dB', 'bins_within_40dB', 'floor_dB'] },
    /* Reading | Liquid | d (mm) | f (Hz) | Γ | Γ_c | Surface | Surface frequency (Hz) | λ (mm, the free wave's) | k | ω²/k | k² (the last three worked by the student) */
    'faraday-waves': { demo: 'Chladni Plates', cols: [(r) => `${r.row}, ${r.shape} dish`, 'material', 'h_mm', 'f_Hz', 'gamma', 'gamma_onset', 'surface', 'wave_Hz', 'lambda_free_mm', null, null, null] },
    'acoustic-levitation': { demo: 'Acoustic Levitation', cols: ['setup_material', 'radius_mm', 'drive_Vpp', 'phase_deg', 'tracked_trap_z_mm', 'Fmax_over_W', 'notes', null] },
    /* Scan | Shape | Material | Thickness h (mm) | Mode/pattern | Frequency f (Hz) | Nodal sketch or description */
    /* drumhead series (every row a Mylar drumhead) go to the second table: Reading | Drive | T (N/m) | Mode (n, m) | f | f/f01 | j ratio | √T;
       the demo's mode text also carries f/f1, which is the student's to work out here, so only the (n, m) label is taken */
    chladni: { demo: 'Chladni Plates', cols: [(r) => `${r.row}, ${r.drive} drive, ${r.driver}, Q = ${r.Q}`, 'shape', 'material', 'h_mm', 'mode', 'f_Hz', null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.material === 'Mylar drumhead'), cols: ['row', 'driver', 'T_N_per_m', (r) => String(r.mode || '').replace(/, f\/f1 = .*$/, ''), 'f_Hz', null, null] }] },
    /* Scan | Motion | Emitted f₀ (Hz) | Speed (m/s) | Direction | Observed f (Hz) | f/f₀; Speed is the part along the line of sight */
    /* Run | β | θ at emission (°) | λ (nm) | λ′ (nm) | λ′/λ | 1 − β cos θ | γ from data | 1/γ² | β² (the last five worked by the student) */
    'doppler-light': { demo: 'Doppler Effect (Light)', cols: ['row', 'beta', 'theta_deg', 'lambda_nm', 'lambda_obs_nm', null, null, null, null, null] },
    doppler: { demo: 'Doppler Effect', cols: ['row', (r) => (r.motion === 'both' ? `both: source ${r.vs_line_m_s} m/s, observer ${r.vo_line_m_s} m/s along the line` : r.motion),
      'f0_Hz', 'speed_m_s', 'direction', 'f_obs_Hz', 'ratio'] },
    /* Trial | Gas | T (°C) | d (m) | Δt (ms) | Observation */
    'sound-waves': { demo: 'Sound Waves and the Speed of Sound', cols: ['row', 'gas', 'T_C', 'd_m', 'dt_ms', null] },
    /* Heap j | x (cm) | Rod | L_rod (m) | Mode n | f (Hz) | Gas | T (°C) */
    'kundts-tube': { demo: "Kundt's Tube", cols: ['pile', 'x_cm', 'rod', 'L_rod_m', 'n', 'f_Hz', 'gas', 'T_C'] },
    /* Trial | f (Hz) | A (mm) | T (N) | P (mW) | A² (mm²) | f² (Hz²) | Observation */
    'wave-power': { demo: 'Energy and Power of a Wave', cols: ['row', 'f_Hz', 'A_mm', 'T_N', 'P_mW', 'A2_mm2', 'f2_Hz2', null] },
    /* Trial | x (m) | y (m) | r₁ (m) | r₂ (m) | Level (dB) | Loud or quiet */
    'two-speaker': { demo: 'Two Speaker Interference', cols: [(r) => `${r.row}, ${r.f_Hz} Hz, d = ${r.d_m} m${r.speaker2 === 'in phase' ? '' : ', speaker 2 ' + r.speaker2}`, 'x_m', 'y_m', 'r1_m', 'r2_m', 'level_dB', null, null, null] },
    /* Trial | Setup | Known depth (cm) | Echo time t (μs) | Angle θ (°) | Doppler shift Δf (Hz) | Notes */
    ultrasound: { demo: 'Ultrasound: Echoes and Blood Flow', cols: ['row', (r) => `${r.setup}, ${r.f0_MHz} MHz${r.profile ? ', ' + r.profile : ''}`, 'known_depth_cm', 'cursor_time_us', 'angle_deg', 'cursor_shift_Hz', null] },
    /* Reading | Distance r (m) | Sources | Sound level β (dB) | log₂ r | Intensity I (W/m²) */
    'sound-intensity': { demo: 'Sound Intensity and Decibels', cols: ['row', 'r_m', (r) => [r.source_A_W === 'mystery' ? 'A mystery' : r.source_A_W && `A ${r.source_A_W} W`,
      r.source_B_W && `B ${r.source_B_W} W`, r.background_dB && `background ${r.background_dB} dB`].filter(Boolean).join(', '), 'L_dB', null, null] },
    /* Reading | Band (Hz) | Room L × W × H (m) | Walls and floor | Volume V (m³) | Surface S (m²) | Measured T (s) | Absorption A (m²) | 1/A (1/m²) | Sabine T (s) */
    'room-acoustics': { demo: 'Room Acoustics', cols: ['row', 'band_Hz', (r) => `${r.room_L_m} × ${r.room_W_m} × ${r.room_H_m}`, roomWalls, 'V_m3', 'S_m2', 'T_measured_s', null, null, null] },
    /* Reading | Walls | Band (Hz) | Distance r (m) | log₂ r | Level L (dB) */
    'anechoic-chamber': { demo: 'Room Acoustics', cols: ['row', roomWalls, 'band_Hz', 'r_m', null, 'L_dB'] },
    /* Table 1 (Cochlea rows): Reading | f (Hz) | log₁₀ f (typed) | Place of the peak from the base (mm) | λ in air (m);
       a Loudness series goes to Table 2: Reading | f (Hz) | β (dB) | I (typed) | phons | sones. Table 3 (audiograms) is typed. */
    hearing: { demo: 'Hearing and the Ear', cols: ['row', 'f_Hz', null, 'x_base_mm', 'lambda_m'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'loud'), cols: ['row', 'f_Hz', 'L_dB', null, 'phons', 'sones'] }] },
  });
  /* ==ACOUSTICS END== */
  /* ==THERMO START== Thermodynamics worksheets (thermo.html) and their demo column maps. */
  const THERMO = ['heating-curve' /* States of Matter demo, Beaker view */, 'bonds-and-latent-heat' /* States of Matter demo, Atoms view */,
    'thermal-equilibrium', 'gas-thermometer', 'thermal-expansion', 'heat-conduction' /* Temperature and Heat demo, one per view */,
    'heat-capacities-of-gases', 'ruchardt' /* Heat Capacities of Gases demo */, 'free-expansion', 'einstein-solids', 'second-law' /* Entropy demo */,
    'ideal-gas', 'heat-engines', 'blackbody', 'convection' /* Temperature and Heat demo, Cooling view (2026-10-24) */, 'ising',
    'diffusion' /* Gas in a Box demo, two gases and a divider (2026-10-25) */];
  ENABLED.push(...THERMO);
  Object.assign(FROM_DEMO, {
    /* Reading | Time t (s) | Temperature T (°C) | Balance m (g) | Stage */
    'heating-curve': { demo: 'States of Matter (Beaker)', cols: ['row', 't_s', 'T_C', 'm_g', null] },
    /* Reading | Heat added Q (kJ/mol) | Temperature T (K) | Bond energy U (kJ/mol) | Solid (%) | Liquid (%) | Vapor (%) */
    'bonds-and-latent-heat': { demo: 'States of Matter (Atoms)', cols: ['row', 'Q_kJ_per_mol', 'T_K', 'U_kJ_per_mol', 'solid_pct', 'liquid_pct', 'vapor_pct'] },
    /* Reading | Time t (s) | T_A (°C) | T_B (°C) | T_A − T_B (°C) | ln[(T_A − T_B)/(1 °C)] */
    'thermal-equilibrium': { demo: 'Temperature and Heat (Equilibrium)', cols: ['row', 't_s', 'T_A_C', 'T_B_C', null, null] },
    /* Reading | Bath | Bath temperature T (°C) | Gas n (mmol) | Pressure P (kPa) */
    'gas-thermometer': { demo: 'Temperature and Heat (Thermometer)', cols: ['row', 'bath', 'bath_T_C', 'n_mmol', 'P_kPa'] },
    /* Reading | Setup and material | Temperature T (°C) | Gauge or level reading (mm) | ΔT (°C) | ΔL/L₀ or ΔV/V₀ */
    'thermal-expansion': { demo: 'Temperature and Heat (Expansion)', cols: ['row', (r) => `${r.setup}, ${r.material}`, 'T_C', 'reading_mm', null, null] },
    /* Reading | Build and layers | Position x (mm) | Temperature T (°C) | Heat flow P (W) */
    'heat-conduction': { demo: 'Temperature and Heat (Conduction)', cols: ['row', (r) => `${r.build}: ${r.layers}`, 'x_mm', 'T_probe_C', 'P_W'] },
    /* Reading | Sphere and air | Time t (s) | Temperature T (°C) | T − T_air (°C) | ln(T − T_air) */
    convection: { demo: 'Temperature and Heat (Cooling)', cols: ['row', (r) => `${r.sphere}, fan ${+r.U_m_s ? r.U_m_s + ' m/s' : 'off'}, room ${r.T_room_C} °C, start ${r.T0_C} °C`, 't_s', 'T_C', null, null] },
    /* Reading | Gas and piston | Heat Q (J) | Temperature T (°C) | Volume V (L) | Pressure P (kPa) */
    'heat-capacities-of-gases': { demo: 'Heat Capacities of Gases', cols: ['row', (r) => `${r.gas}, ${r.n_mol} mol, piston ${r.piston}`, 'Q_J', 'T_C', 'V_L', 'P_kPa'] },
    /* Reading | Gas | Flask volume V (L) | Period T (s) | T² (s²) */
    ruchardt: { demo: "Heat Capacities of Gases (Rüchardt's ball)", cols: ['row', 'gas', 'V_L', 'period_s', null] },
    /* Count on the left n | Time at n (s) | Share of time | Ways C(N, n) | Predicted share */
    'free-expansion': { demo: 'Entropy and the Second Law (Free expansion)', cols: ['n_left', 'time_s', 'share', null, null] },
    /* Reading | Exchanges tried | q_A | q_B | Ω_A | Ω_B | Ω_A Ω_B */
    'einstein-solids': { demo: 'Entropy and the Second Law (Einstein solids)', cols: ['row', 'steps', 'q_A', 'q_B', null, null, null] },
    /* Reading | Device | T_h (K) | T_c (K) | Q_h (J) | Q_c (J) | W (J) | ΔS universe (J/K) | Allowed? */
    'second-law': { demo: 'Entropy and the Second Law (Second law)', cols: ['row', 'device', 'T_h_K', 'T_c_K', 'Q_h_J', 'Q_c_J', 'W_J', null, null] },
    /* Reading | Atoms N | Temperature T (K) | Area A (nm²) | 1/A (1/nm²) | Pressure P (mN/m) | NkT/A (mN/m) | rms speed (m/s) | v_rms² (m²/s²) */
    'ideal-gas': { demo: 'Gas in a Box', cols: ['row', 'N', 'T_K', 'A_nm2', null, 'P_mN_per_m', null, 'rms_m_s', null] },
    /* Reading | Divider and gases (first row of a series only, so the long settings are not repeated on every row) | Time t (ps) |
       A on the right | B on the left | MSD of A (nm²) | MSD of B (nm²) | ln(1 − 2n_A/N_A) */
    diffusion: { demo: 'Gas in a Box (two gases)', cols: ['row', (r) => (+r.row === 1 ? `divider ${r.divider}; A: ${r.gas_A}; B: ${r.gas_B}` : ''), 't_ps', 'A_right', 'B_left', 'msd_A_nm2', 'msd_B_nm2', null] },
    /* Reading | Cycle and gas | Setting | Q_in (J) | Q_out (J) | W_net (J) | η = W/Q_in or COP | Formula η or COP | 1/T_h or ln r | ln(1 − η) */
    'heat-engines': { demo: 'Heat Engine Cycles', cols: ['row', (r) => `${r.cycle}, ${r.gas}${r.run === 'backward' ? ', backward' : ''}${r.regenerator ? ', regenerator ' + r.regenerator : ''}`,
      (r) => [r.T_h_K !== '' && `T_h ${r.T_h_K} K`, r.T_c_K !== '' && `T_c ${r.T_c_K} K`, r.r !== '' && `r ${r.r}`, r.r_c !== '' && `r_c ${r.r_c}`, r.r_p !== '' && `r_p ${r.r_p}`].filter(Boolean).join(', '),
      'Q_in_J', 'Q_out_J', 'W_net_J', null, null, null, null] },
    /* Reading | Temperature T (K) | Peak wavelength (nm) | Flux F (W/m²) | 1/T | ln T | ln F */
    blackbody: { demo: 'Blackbody Radiation', cols: ['row', 'T_K', 'peak_nm', 'flux_W_m2', null, null, null] },
    /* Reading | Lattice and update | T | ⟨∣m∣⟩ | ± | ⟨e⟩ | c | ± | ⟨∣m∣⟩⁸ | sinh⁻⁴(2/T) */
    ising: { demo: 'Ising Model', cols: ['row', (r) => `${r.L}, ${r.update}`, 'T', 'abs_order', 'abs_order_err', 'e', 'c', 'c_err', null, null],
      /* every reading at T_c: Reading | Update | L | ⟨∣m∣⟩ | c | χ | τ_int (sweeps) | ln L | ln ⟨∣m∣⟩ | ln χ */
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => Math.abs(+r.T - 2.269185) < 0.0005), cols: ['row', 'update', 'L', 'abs_order', 'c', 'chi', 'tau_int_sweeps', null, null, null] }] },
  });
  /* ==THERMO END== */
  /* ==MODERN START== Modern Physics worksheets (modern.html) and their demo column maps. Threads for other chapters push into MODERN. */
  const MODERN = [];
  /* Vol. 3 ch. 5 (relativity) and ch. 6 (photons and matter waves) */
  MODERN.push('velocity-addition', 'relativistic-momentum', 'relativistic-energy' /* Velocity, Momentum and Energy Near c demo, one per view */);
  MODERN.push('photoelectric', 'compton', 'franck-hertz', 'spacetime', 'speed-of-light', 'rutherford', 'spectra', 'wave-particle-duality' /* Double Slit demo */, 'relativity-em',
    'doppler-light' /* Doppler demo, Light (Vol. 3 §5.7, 2026-10-24); Record reading takes light readings since 2026-11-16 */, 'e-over-m' /* e/m of the Electron, 2026-10-24 */);
  MODERN.push('millikan'); /* Millikan Oil Drop, 2026-11-19 */
  Object.assign(FROM_DEMO, {
    /* Reading | Launch speed u′ (c) | Probe time A to B Δt (s) | Ground speed u (c) | u − u′ (c) | 1 − uu′/c² | Rocket time A to B (s) */
    'velocity-addition': { demo: 'Velocity, Momentum and Energy Near c (Adding velocities)', cols: ['row', 'u_prime_c', 'probe_dt_s', null, null, null, 'rocket_dt_s'] },
    /* Reading | Particle | Field E (MV/m) | Time t (ns) | Distance x (m) | Speed v (c) | γ | γv (c) */
    'relativistic-momentum': { demo: 'Velocity, Momentum and Energy Near c (Steady force)', cols: ['row', 'particle', 'E_MV_m', 't_ns', 'x_m', 'v_c', null, null] },
    /* Reading | Voltage V (MV) | Flight time t (ns) | Bend radius r (cm) | Speed v (c) | v² (c²) | γ | pc (MeV) */
    'relativistic-energy': { demo: 'Velocity, Momentum and Energy Near c (Electron flight)', cols: ['row', 'V_MV', 't_ns', 'r_cm', null, null, null, null] },
    /* Reading | Metal | Wavelength λ (nm) | Frequency f (10¹⁴ Hz) | Stopping voltage V₀ (V) | Meter at V₀ (nA) */
    photoelectric: { demo: 'Photoelectric Effect', cols: ['row', 'metal', 'wavelength_nm', (r) => (+r.frequency_Hz / 1e14).toFixed(4), 'stopping_voltage_V', 'meter_reading_nA'] },
    /* Reading | Angle θ (°) | 1 − cos θ | Scattered wavelength λ′ (pm) | Shift Δλ (pm) | Electron energy T (keV) | Electron angle φ (°) */
    compton: { demo: 'Compton Scattering', cols: ['row', 'theta_deg', null, 'lamP_pm', null, 'T_keV', 'phi_deg'] },
    /* Reading | Gas and settings | Accelerating voltage U (V) | Collector current I (nA); a series of marked peaks (every row has a
       peak order) goes to the second table: Reading | Gas and settings | Peak order n | Peak voltage U_n (V) | Spacing to the previous peak (V) */
    'franck-hertz': { demo: 'Franck–Hertz Experiment', cols: ['row', (r) => `${r.gas === 'Neon' ? 'Neon' : `Mercury, ${r.T_C} °C`}, retarding ${r.Ur_V} V, contact ${r.Uc_V} V`, 'U_V', 'I_nA'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.n), cols: ['row', (r) => `${r.gas === 'Neon' ? 'Neon' : `Mercury, ${r.T_C} °C`}, retarding ${r.Ur_V} V, contact ${r.Uc_V} V`, 'n', 'U_V', null] }] },
    /* Reading | Event | Speed β | ct (ly) | x (ly) | ct′ (ly) | x′ (ly) | (ct′)² (ly²) | (x′)² (ly²) */
    spacetime: { demo: 'Spacetime Diagrams', cols: ['row', 'event', 'beta', 'ct', 'x', 'ctp', 'xp', null, null] },
    /* Reading | Direction | Signed speed f (rev/s) | Micrometer reading s (mm) | D (m) | B (m) */
    'speed-of-light': { demo: 'Speed of Light', cols: ['row', 'direction', 'signed_rev_per_s', 'micrometer_mm', 'D_m', 'B_m'] },
    /* Reading | Target and beam | Angle θ (°) | Counts N | Solid angle ΔΩ (sr) | N/ΔΩ (1/sr) | ln sin(θ/2) | ln(N/ΔΩ) */
    rutherford: { demo: 'Rutherford Scattering', cols: ['row', (r) => `${r.target}, ${r.K_MeV} MeV, ${r.fired} fired, b max ${r.bmax_fm} fm`, 'theta_deg', 'counts', 'dOmega_sr', null, null, null] },
    /* Reading | Source | Air wavelength λ (nm) | Upper level n | 1/n² | Vacuum wavelength (nm) | 1/λ in vacuum (1/µm) */
    /* Reading | Setup | Voltage V (kV) | Detector η (%) | B − A (µm) | Hits at A | Hits at B | Wavelength λ (pm) | 1/(pc) (1/MeV) | Contrast */
    'wave-particle-duality': { demo: 'Double Slit', cols: ['row', (r) => `${r.particle}, a ${+(r.a_mm * 1000).toPrecision(6)} µm, d ${+(r.d_mm * 1000).toPrecision(6)} µm, L ${r.L_m} m${r.v_m_s ? `, ${r.v_m_s} m/s` : ''}, ${r.hits} hits, window ${r.w_um} µm`, 'V_kV', 'eta_pct', 'BA_um', 'nA', 'nB', null, null, null] },
    /* Reading | Setup | Electron drift βᵥ | Charge speed βᵤ | F in the lab (N) | F′ in the charge's frame (N) | Net λ′ in the charge's frame (µC/m) | γᵤ | γᵤβᵤβᵥ | F′/F */
    /* Trial | U (V) | I (A) | r left (mm) | r right (mm) | r (mm) | B (mT) | e/m (C/kg) | % error | B²r² | 2U; the demo's scale reads in cm */
    'e-over-m': { demo: 'e/m of the Electron', cols: ['row', 'V_volts', 'I_amps', (r) => (10 * r.r_left_cm).toFixed(1), (r) => (10 * r.r_right_cm).toFixed(1), null, null, null, null, null, null] },
    /* Drop | t_f | V | Top plate | t_E | v_f | v_E | r | q (size) | n | q/n; n and q/n are the student's */
    millikan: { demo: 'Millikan Oil Drop', cols: ['drop', 't_fall_s', 'V_volts', 'top_plate', 't_E_s', 'vf_um_s', 'vE_um_s', 'r_um', 'abs_q_1e19_C', null, null] },
    'relativity-em': { demo: 'Magnetism from Relativity', cols: ['row', (r) => `${r.charge}, r = ${r.r_cm} cm`, 'v', 'u', 'F_N', 'Fp_N', 'lamp_uC_m', null, null, null] },
    spectra: { demo: 'Spectra Explorer', cols: ['row', (r) => (r.ion ? `${r.source} ${r.ion}` : r.source), 'lambda_nm', null, null, null, null] },
  });
  ENABLED.push(...MODERN);
  Object.assign(FROM_DEMO, {
  });
  /* Vol. 3 ch. 9 to 11 (condensed matter, nuclear, particles and cosmology), kept in its own list so the chapter threads don't collide */
  const MODERN_9_11 = ['radioactive-decay', 'decay-chains' /* Radioactive Decay demo: one step setups, chains */, 'binding-energy',
    'gamma-spectroscopy', 'gamma-absorption' /* Gamma Spectroscopy demo */, 'hubble-law' /* Cosmic Distance Ladder, rung 4 */,
    'molecular-bonds', 'hcl-spectrum', 'hcl-spectrum-light' /* Molecules: Bonds and Spectra demo */,
    'cosmic-expansion', 'thermal-history', 'big-bang-helium' /* The Big Bang and the Fate of the Universe demo, first part */,
    'lattice-energy', 'energy-bands', 'energy-bands-periodic', 'semiconductor-doping', 'pn-junction' /* Crystals, Bands and Semiconductors demo */,
    'particle-reactions', 'quark-model', 'invariant-mass' /* Particles, Quarks and Conservation Laws demo */,
    'nuclear-reactions', 'critical-mass', 'fusion-gamow', 'radiation-dose' /* Nuclear Reactions and Binding Energy demo (with binding-energy above, its second part since 2026-12-29) */];
  MODERN.push(...MODERN_9_11); ENABLED.push(...MODERN_9_11);
  Object.assign(FROM_DEMO, {
    /* Reading | Setup and N₀ | Time t | Parents left N | N/N₀ | ln(N/N₀) */
    'radioactive-decay': { demo: 'Radioactive Decay', cols: ['row', (r) => `${r.setup}, N₀ = ${r.N0}, t in ${r.unit}`, 't', 'parent', null, null] },
    /* Reading | Setup and N₀ | Time t | Parents N_P | Daughters N_D | Stable N_S | Activity ratio R_D/R_P | ln N_D */
    'decay-chains': { demo: 'Radioactive Decay (chains)', cols: ['row', (r) => `${r.setup}, N₀ = ${r.N0}, t in ${r.unit}`, 't', 'parent', 'daughter', 'stable', null, null] },
    /* Reading | Nuclide | Z | N | A | Mass excess Δ (MeV) | B (MeV) | B/A (MeV) | B/A liquid drop (MeV) */
    'binding-energy': { demo: 'Nuclear Reactions and Binding Energy (The curve of binding energy)', cols: ['row', 'nuclide', 'Z', 'N', 'A', 'dm_MeV', 'B_MeV', 'BA_MeV', 'BA_ldm_MeV'] },
    /* Reading | Source | Centroid (channel) | Known energy E (keV) | Net counts | FWHM (channel) | Energy from the demo's calibration (keV) */
    'gamma-spectroscopy': { demo: 'Gamma Spectroscopy', cols: ['row', 'source', 'centroid_ch', null, 'net', 'fwhm_ch', 'E_keV'] },
    /* Reading | Distance d (cm) | Absorber | Mass thickness x (g/cm²) | Live time (s) | Net counts | Net rate R (1/s) | ln R | 1/√R (√s) */
    'gamma-absorption': { demo: 'Gamma Spectroscopy (absorption)', cols: ['row', 'd_cm', 'absorber', 'x_g_cm2', 'live_s', 'net', 'rate_per_s', null, null] },
    /* Reading | Galaxy | Distance indicator | Calibration a, M (mag) | Distance d (Mpc) | Your redshift z | Recession velocity v = cz (km/s) */
    'hubble-law': { demo: 'Cosmic Distance Ladder', cols: ['row', 'galaxy', 'indicator', (r) => `a = ${r.a}, M = ${r.M_Ia}`.replace(/-/g, '−'), 'd_Mpc', 'z_comb', null] },
    /* Reading | Molecule and state | Separation r (nm) | Energy U (eV) | 1/r (1/nm) */
    'molecular-bonds': { demo: 'Molecules: Bonds and Spectra (Ionic and Covalent bond)', cols: ['row', 'molecule', 'r_nm', 'U_eV', null] },
    /* Reading | Wavenumber (cm⁻¹) | Relative absorbance | Line | m | Spacing to the next line (cm⁻¹) */
    'hcl-spectrum': { demo: 'Molecules: Bonds and Spectra (HCl spectrum)', cols: ['row', 'nu_cm', 'absorbance', null, null, null] },
    /* Reading | Model | Time from today t (Gyr) | Galaxy | Distance d (Mpc) | Speed v (km/s) */
    'cosmic-expansion': { demo: 'The Big Bang and the Fate of the Universe (Expansion)', cols: ['row', 'model', 't_Gyr', 'galaxy', 'd_Mpc', null] },
    /* Reading | Time t (s) | Temperature T (K) | kT (eV) | log₁₀ t | log₁₀ T */
    'thermal-history': { demo: 'The Big Bang and the Fate of the Universe (Thermal history)', cols: ['row', 't_s', 'T_K', 'kT_eV', null, null] },
    /* Reading | Freeze out kT_f (MeV) | Lifetime τ (s) | Deuterium time t_D (s) | Neutrons at freeze out | Neutrons left at t_D | Helium nuclei | 1/kT_f | ln(n/p) | Y */
    'big-bang-helium': { demo: 'The Big Bang and the Fate of the Universe (Helium)', cols: ['row', 'kTf_MeV', 'tau_s', 'tD_s', 'n_f', 'n_D', 'He', null, null, null, null] },
    /* Reading | Salt | Structure | r0 (nm) | n | α | Table U (kJ/mol) | U per ion pair (eV) | (1 − 1/n)/r0 (1/nm) */
    'lattice-energy': { demo: 'Crystals, Bands and Semiconductors (Crystal)', cols: ['row', 'salt', 'structure', 'r0_nm', 'n', 'alpha', 'U_table_kJ_mol', null, null] },
    /* Reading | Atoms N | Spacing d (nm) | Lowest s level (eV) | Highest s level (eV) | Lowest p level (eV) | Width w (eV) | Gap (eV) | ln(w / 1 eV) */
    'energy-bands': { demo: 'Crystals, Bands and Semiconductors (Bands)', cols: ['row', 'N', 'd_nm', 's_low_eV', 's_high_eV', 'p_low_eV', null, null, null] },
    /* Reading | Sample | T (K) | n (cm⁻³) | p (cm⁻³) | 1/T (1/K) | ln(n / 1 cm⁻³) | ln n − 1.5 ln T */
    'semiconductor-doping': { demo: 'Crystals, Bands and Semiconductors (Doping)', cols: ['row', (r) => [r.material, +r.ND_cm3 ? `${r.donor} ${r.ND_cm3} cm⁻³` : '', +r.NA_cm3 ? `${r.acceptor} ${r.NA_cm3} cm⁻³` : ''].filter(Boolean).join(', ') + (+r.ND_cm3 || +r.NA_cm3 ? '' : ', undoped'),
      'T_K', 'n_cm3', 'p_cm3', null, null, null] },
    /* Reading | T (K) | V (V) | I (A) | ln(I / 1 A) */
    'pn-junction': { demo: 'Crystals, Bands and Semiconductors (Junction)', cols: ['row', 'T_K', 'V_V', 'I_A', (r) => (+r.I_A > 0 ? Math.log(+r.I_A).toFixed(4) : '')] },   /* ln(I / 1 A) filled on Export (2026-11-16) */
    /* Reading | Reaction | Beam | Charge Q before → after | Baryon number B | L_e | L_μ | L_τ | Strangeness S | Energy to spare (MeV) | My prediction | Verdict */
    'particle-reactions': { demo: 'Particles, Quarks and Conservation Laws (Reactions)', cols: ['row', 'reaction', 'beam', 'Q', 'B', 'Le', 'Lmu', 'Ltau', 'S', 'spare_MeV', 'prediction', 'verdict'] },
    /* Reading | Quarks | Spin J | Charge Q (e) | Baryon number B | Strangeness S | Isospin I₃ | Hadron | Mass (MeV/c²) */
    'quark-model': { demo: 'Particles, Quarks and Conservation Laws (Quarks)', cols: ['row', 'quarks', 'J', 'Q', 'B', 'S', 'I3', 'hadron', 'mass_MeV'] },
    /* Reading | Event | B (T) | r₊ (cm) | r₋ (cm) | Opening angle θ (°) | p₊ (MeV/c) | p₋ (MeV/c) | M if π⁺π⁻ (MeV/c²) | M if pπ⁻ (MeV/c²) | Parent */
    'invariant-mass': { demo: 'Particles, Quarks and Conservation Laws (Detector)', cols: ['row', 'event', 'B_T', 'r_plus_cm', 'r_minus_cm', 'theta_deg', null, null, null, null, null] },
    /* Reading | Reaction | Mass before (u) | Mass after (u) | Projectile K (MeV) | Products K (MeV) | Allowed? | Q from masses (MeV) | K after − K before (MeV) */
    'nuclear-reactions': { demo: 'Nuclear Reactions and Binding Energy (Reactions)', cols: ['row', 'reaction', 'M_in_u', 'M_out_u', 'K_MeV', 'K_out_MeV', 'allowed', null, null] },
    /* Reading | Material | Radius R (cm) | Mass M (kg) | Generations | k | Uncertainty in k | Leaked (%) */
    'critical-mass': { demo: 'Nuclear Reactions and Binding Energy (Chain reaction)', cols: ['row', 'material', 'R_cm', 'M_kg', 'generations', 'k', 'leak_pct'] },
    /* Reading | Nuclei | T (million K) | kT (keV) | Gamow peak E₀ (keV) | Peak width (keV) | Barrier (keV) | ⟨σv⟩ (cm³/s) | ln kT | ln E₀ */
    'fusion-gamow': { demo: 'Nuclear Reactions and Binding Energy (Fusion)', cols: ['row', 'pair', 'T_MK', 'kT_keV', 'E0_keV', 'fwhm_keV', 'VC_keV', 'sigv_cm3_s', null, null] },
    /* Reading | Source | Activity (MBq) | Distance r (m) | Shield | Thickness x (cm) | Dose rate (µSv/h) | 1/r² (1/m²) | ln(dose rate) */
    'radiation-dose': { demo: 'Nuclear Reactions and Binding Energy (Dose)', cols: ['row', 'source', 'A_MBq', 'r_m', 'shield', 'x_cm', 'rate_uSv_h', null, null] },
  });
  /* Vol. 3 ch. 7 and 8 (quantum mechanics, atomic structure), kept in its own list so the chapter threads don't collide */
  const MODERN_7_8 = ['orbital-magnetic-moment', 'stern-gerlach', 'zeeman-effect' /* Atoms in a Magnetic Field demo, one per view */,
    'periodic-table', 'x-ray-spectra' /* Shells, the Periodic Table and X-Rays demo, one per view */,
    'quantum-tunneling', 'energy-levels', 'uncertainty-principle' /* Quantum Wave Packets demo, by setup */,
    'hydrogen-atom' /* Hydrogen Orbitals demo */, 'laser-threshold' /* Lasers demo */, 'spin-resonance' /* Spin Resonance bench */];
  MODERN.push(...MODERN_7_8); ENABLED.push(...MODERN_7_8);
  Object.assign(FROM_DEMO, {
    /* Reading | n | l | m_l | Field B (T) | Current I (A) | Area A (m²) | Moment μ = IA (A·m²) | Bohr angular momentum L (J·s) | Energy shift U (meV) */
    'orbital-magnetic-moment': { demo: 'Atoms in a Magnetic Field (Orbit)', cols: ['row', 'n', 'l', 'm_l', 'B_T', 'I_A', 'A_m2', null, 'L_Bohr_J_s', 'U_meV'] },
    /* Reading | Atoms | Mass M (u) | Field gradient dB/dz (T/m) | Speed v (m/s) | Drift L₂ (cm) | Cursor z (mm) | 1/v² (s²/m²) */
    'stern-gerlach': { demo: 'Atoms in a Magnetic Field (Stern–Gerlach)', cols: ['row', 'atom', 'mass_u', 'G_T_per_m', 'v_m_s', 'L2_cm', 'cursor_mm', null] },
    /* Reading | Line | Field B (T) | Seen | Cursor shift Δλ (pm) | Energy shift ΔE (μeV) */
    'zeeman-effect': { demo: 'Atoms in a Magnetic Field (Zeeman effect)', cols: ['row', 'line', 'B_T', (r) => `${r.look} the field`, 'cursor_pm', null] },
    /* Reading | Element | Z | Configuration | Outer shell n | Electrons in outer shell | Ionization energy IE (eV) | Z_eff */
    'periodic-table': { demo: 'Atoms, X-Rays and Photons in Matter (Shells)', cols: ['row', 'element', 'Z', 'configuration', 'outer_n', 'outer_electrons', 'IE_eV', null] },
    /* Reading | Target | Z | Tube voltage V (kV) | Cursor wavelength λ (pm) | Cursor energy E (keV) | 1/V (1/kV) | √E (√keV) */
    'x-ray-spectra': { demo: 'Atoms, X-Rays and Photons in Matter (X-ray tube)', cols: ['row', 'target', 'Z', 'V_kV', 'cursor_pm', 'cursor_keV', null, null] },
    /* Quantum Wave Packets: Reading | Setup | Height V₀ (eV) | Width a (nm) | Packet energy E₀ (eV) | Reflected R | Transmitted T | ln T */
    'quantum-tunneling': { demo: 'Quantum Wave Packets (scattering)', cols: ['row', 'setup', 'V0_eV', 'a_nm', 'E0_eV', 'R', 'T', null] },
    /* Reading | Well | Width L (nm) | Level spacing ħω (eV) | Level n | Energy E_n (eV) | n²/L² (1/nm²) */
    'energy-levels': { demo: 'Quantum Wave Packets (wells)', cols: ['row', (r) => (r.V0_eV !== '' ? `${r.setup}, V₀ = ${r.V0_eV} eV` : r.setup), 'L_nm', 'hbar_omega_eV', 'n', 'E_eV', null] },
    /* Reading | Width σ (nm) | Time t (fs) | Spread Δx (nm) | Momentum spread Δp (eV/c) | Δx·Δp (ħ) | 1/σ (1/nm) | t² (fs²) | Δx² (nm²) */
    'uncertainty-principle': { demo: 'Quantum Wave Packets (free particle)', cols: ['row', 'sigma_nm', 't_fs', 'dx_nm', 'dp_eV_c', 'dxdp_hbar', null, null, null] },
    /* Reading | Orbital | n | l | Positions found N | Mean r of the finds (a₀) | Standard error (a₀) | Most probable r (a₀) | 3n² − l(l + 1) */
    'hydrogen-atom': { demo: 'Hydrogen Orbitals', cols: ['row', 'orbital', 'n', 'l', 'N', 'r_mean', 'r_se', 'r_mp', null] },
    /* Reading | Medium | Mirror R | Pump rate W (1/s) | Absorbed pump power (W) | Output power (W) | Inversion N/N_th */
    'laser-threshold': { demo: 'Lasers and Stimulated Emission (Laser)', cols: ['row', 'medium', 'R', 'W_per_s', 'Pabs_W', 'Pout_W', 'N_over_Nth'] },
    /* Sample | Range | Probe frequency ν (MHz) | Method | Time or voltage reading (units) | Temperature t (°C) | B₂₀ (mT) | Scan field B_scan (mT) | Total field B (mT) */
    'spin-resonance': { demo: 'Spin Resonance', cols: ['sample', 'range', 'nu_MHz', (r) => `${r.method}, ${r.sweep}`, (r) => `${r.reading} ${r.unit}`, 'temp_C', 'B20_mT', 'Bscan_mT', 'B_mT'] },
  });
  /* Vol. 3 §9.8, the Meissner effect (Superconductors demo, 2026-10-24) */
  MODERN.push('meissner-effect'); ENABLED.push('meissner-effect');
  Object.assign(FROM_DEMO, {
    /* Reading | Sample | Temperature T (K) | Applied field B (mT) | Moment m (mA·m²) | Field at the equator (mT) | T² (K²) */
    'meissner-effect': { demo: 'Superconductors and the Meissner Effect', cols: ['row', (r) => `${r.sample}, ${r.model}`, 'T_K', 'B_mT', 'm_mAm2', 'B_eq_mT', null] },
  });
  /* Bose–Einstein Condensation demo (2026-11-15): box readings fill Table 1, harmonic trap readings Table 2 */
  MODERN.push('bose-einstein-condensation'); ENABLED.push('bose-einstein-condensation');
  Object.assign(FROM_DEMO, {
    /* Table 1: Reading | Atom | Atoms N | Box side L (µm) | T (nK) | λ_T (µm) | Overlap Nλ_T²/L² | Packets touch at (nK) | N₀ | N₀/N (%) | 1/T | λ_T²
       Table 2: Reading | Atom | Atoms N | Trap frequency f (Hz) | T (nK) | N₀ | N₀/N (%) | T_c (nK) | T² | 1 − (T/T_c)² */
    'bose-einstein-condensation': { demo: 'Bose–Einstein Condensation', cols: ['row', 'atom', 'N', 'L_um', 'T_nK', 'lambda_um', 'overlap', 'touch_nK', 'N0', 'frac_pct', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.container === 'trap'), cols: ['row', 'atom', 'N', 'f_Hz', 'T_nK', 'N0', 'frac_pct', 'Tc_nK', null, null] }] },
  });
  /* Worksheet sweep, Modern (2026-10-31): a new worksheet for the Alpha decay and Beta decay views of Radioactive Decay */
  MODERN.push('alpha-and-beta-decay'); ENABLED.push('alpha-and-beta-decay');
  Object.assign(FROM_DEMO, {
    /* Table 1: Reading | Emitter | Daughter Z_d | Q (MeV) | r₀ (fm) | Measured T½ (s) | Model T½ (s) | Z_d/√Q | log₁₀ T½ measured | log₁₀ T½ model
       Table 2: Reading | Nuclide | Q (keV) | Decays N | Mean energy, your decays (keV) | Mean energy, spectrum (keV) | Q/3 (keV) | Mean ÷ Q */
    'alpha-and-beta-decay': { demo: 'Radioactive Decay (Alpha decay and Beta decay)', cols: ['row', 'emitter', 'Zd', 'Q_MeV', 'r0_fm', 'T_meas_s', 'T_model_s', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'beta'), cols: ['row', 'nuclide', 'Q_keV', 'n', 'mean_run_keV', 'mean_spec_keV', null, null] }] },
  });
  /* new parts of existing worksheets from the same sweep, each a table of its own after the first (FROM_DEMO fills the first in order) */
  /* Energy Bands in a Periodic Potential (split from energy-bands 2026-11-16): Reading | V₀ | b | a | Band 1 bottom | Band 1 top | Band 2 bottom | First gap | Width of band 1 | ln(width) */
  FROM_DEMO['energy-bands-periodic'] = { demo: 'Crystals, Bands and Semiconductors (Bands)', cols: ['row', 'V0_eV', 'b_nm', 'a_nm', 'band1_bottom_eV', 'band1_top_eV', 'band2_bottom_eV', 'gap1_eV', null, null] };
  /* The Curve of Binding Energy, Table 2: Reading | Nucleus | Z | N | Status | Half life | S_n | S_p (the Build view) */
  FROM_DEMO['binding-energy'].alt = [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'build'), cols: ['row', 'nucleus', 'Z', 'N', 'status', (r) => r.half_life.replace(/^half life /, ''), 'Sn_MeV', 'Sp_MeV'] }];
  /* ==MODERN END== */
  /* ==ASTRO START== Astronomy worksheets (astro.html) and their demo column maps. */
  const CURVE_TABLES_LATER = [];   /* curve tables named before CURVE_TABLES exists */
  const ASTRO = ['exoplanets' /* Finding Exoplanets demo, 2026-10-24 */];
  ASTRO.push('seasons', 'moon-phases', 'lagrange-points', 'rotation-curves'); /* the sky, gravitation and galaxy demos, 2026-10-24 */
  ENABLED.push(...ASTRO);
  Object.assign(FROM_DEMO, {
    /* Reading | System | R_s (R☉) | R_p (R⊕) | M_p (M⊕) | Time from mid transit (h) | Brightness drop (ppm) | Star velocity (m/s) | (R_p/R_s)² (ppm) */
    exoplanets: { demo: 'Finding Exoplanets', cols: ['row', (r) => (+r.noise_ppm ? `${r.system}, noise ${r.noise_ppm} ppm and ${r.noise_m_s} m/s` : r.system), 'Rs_Rsun', 'Rp_RE', 'Mp_ME', 't_h', 'drop_ppm', 'v_m_s', null] },
    /* Reading | Date | Day of the year | φ (°) | ε (°) | δ (°) | Noon Sun altitude (°) | Day length (h) | r (AU) | Q (W/m²) | (1 AU/r)² */
    seasons: { demo: 'Sun, Earth and Moon', cols: ['row', 'date', 'day', 'lat_deg', 'tilt_deg', 'dec_deg', 'alt_deg', 'day_h', 'r_AU', 'Q_W_m2', null] },
    /* Reading | Time from start (d) | Days since new moon | E (°) | Illuminated (%) | Moonrise | Highest | Moonset (h) | Nodes from Sun line (°) | Sun to nearest node (°) | β (°) | Eclipse | (1 − cos E)/2 (%) */
    'moon-phases': { demo: 'Sun, Earth and Moon', cols: ['row', 't_d', 'days', 'E_deg', 'lit_pct', 'rise_h', 'transit_h', 'set_h', 'node_deg', 'node_dist_deg', 'beta_deg', 'eclipse', null] },
    /* Reading | μ | L1 from m₂ (a) | L2 from m₂ (a) | L2 growth time ×e (P) | L4 | L4 libration period (P) | t (P) | C | Perihelion | Aphelion (a) | Period (P) | Tisserand T | (μ/3)^(1/3) | μ^(−1/2) */
    'lagrange-points': { demo: 'Lagrange Points', cols: ['row', 'mu', 'L1_a', 'L2_a', 'L2_efold_P', (r) => (r.L4 === 'stable' ? 'stable' : r.L4 ? `unstable, grows ×e in ${r.L4_efold_P} P` : ''), 'L4_lib_P', 't_P', 'C', 'peri_a', 'apo_a', 'T_P', 'tiss', null, null] },
    /* Reading | Setup | r (kpc, or AU) | v (km/s) | Visible alone (km/s) | M(<r) = v²r/G (M☉) | Visible mass inside r (M☉) | Dark matter share of v² (%) | Period (Myr, or yr) | Line | Shift of the edge | Speed from the shift (km/s) | 1/r | v² */
    'rotation-curves': { demo: 'The Milky Way and Galaxy Rotation Curves (Rotation curves and dark matter)', cols: ['row', 'setup', 'r', 'v_km_s', 'v_vis', 'M_dyn', 'M_vis', 'dm_pct', 'period', 'line', 'shift', 'v_shift', null, null] },
  });
  /* Black Holes and Lensing demo (2026-10-24), split 2026-11-16: Gravitational Lensing (black-holes) and Near a Black Hole (black-holes-near) */
  ASTRO.push('black-holes', 'black-holes-near'); ENABLED.push('black-holes', 'black-holes-near');
  Object.assign(FROM_DEMO, {
    /* Reading | Lens mass M (M☉) | D_L (kpc) | D_S (kpc) | θ_E (mas) | θ_E² (mas²) */
    'black-holes': { demo: 'Black Holes and Lensing', cols: ['row', 'M_Msun', 'DL_kpc', 'DS_kpc', 'thetaE_mas', null],
      alt: [
        /* a light curve (lensing readings, one lens mass): Reading | t − t₀ (days) | A, point source | A, source as drawn | u from A | u² | (t − t₀)² */
        { table: 1, when: (rows) => rows.length > 1 && rows.every((r) => r.view === 'Lensing') && new Set(rows.map((r) => r.M_Msun)).size === 1, cols: ['row', 't_days', 'A_point', 'A_source', null, null, null] }] },
    /* Near the hole: Reading | M | r (km) | Clock rate | Tidal stretch (g) | At the horizon (g) | 1/r | (clock rate)² */
    'black-holes-near': { demo: 'Black Holes and Lensing', cols: ['row', 'M_Msun', 'r_km', 'clock_rate', 'tidal_g', 'tidal_horizon_g', null, null],
      alt: [
        /* Ray traced: Reading | r_o (r_s) | Shadow radius (°) | Far away estimate (°) | Ring, exact (°) | Ring, thin lens (°) | sin α | (r_s/r_o)√(1 − r_s/r_o) */
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'Ray traced'), cols: ['row', 'ro_rs', 'shadow_deg', 'shadow_far_deg', 'ring_deg', 'ring_thin_deg', null, null] }] },
  });
  /* Stellar Evolution demo (2026-10-24): readings at several masses and of one star through its life; cluster readings (split 2026-11-16) */
  ASTRO.push('hr-diagram', 'hr-diagram-cluster'); ENABLED.push('hr-diagram', 'hr-diagram-cluster');
  Object.assign(FROM_DEMO, {
    /* Reading | M (M☉) | L (L☉) | T (K) | R (R☉) | Main sequence lifetime t (yr) | log₁₀ M | log₁₀ L | log₁₀ t */
    'hr-diagram': { demo: 'Stellar Evolution', cols: ['row', 'M', 'L_Lsun', 'T_K', 'R_Rsun', 'left_yr', null, null, null],
      alt: [
        /* one star through its life: Reading | Phase | Age (yr) | Time left (yr) | L (L☉) | T (K) | R (R☉) | R from L and T (R☉) */
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Single star') && new Set(rows.map((r) => r.M)).size === 1, cols: ['row', 'phase', 'age_yr', 'left_yr', 'L_Lsun', 'T_K', 'R_Rsun', null] }] },
    /* the cluster: Reading | Age t (yr) | M_to (M☉) | Main sequence | Giants | White dwarfs | Exploded | log₁₀ M_to | log₁₀ N_left */
    'hr-diagram-cluster': { demo: 'Stellar Evolution', cols: ['row', 'cluster_age_yr', 'turnoff_Msun', 'n_ms', 'n_giants', 'n_wd', 'n_exploded', null, null] },
  });
  /* White Dwarf Cooling demo (2026-10-24): one white dwarf through time, or one reading at each of several masses */
  ASTRO.push('white-dwarf-cooling'); ENABLED.push('white-dwarf-cooling');
  Object.assign(FROM_DEMO, {
    /* Reading | Model | Cooling age t (yr) | L (L☉) | T_c (K) | T_eff (K) | Solid (% of the mass) | log₁₀ t | log₁₀ L | log₁₀ T_c */
    'white-dwarf-cooling': { demo: 'White Dwarf Cooling', cols: ['row', 'model', 'age_yr', 'L_Lsun', 'Tc_K', 'Teff_K', 'solid_pct', null, null, null],
      /* several masses: Reading | M (M☉) | R (km) | ρ_c (g/cm³) | T_m (K) | Crystallization begins at age (yr) | T_eff then (K) | ρ_c^(1/3) | log₁₀ M | log₁₀ R */
      alt: [{ table: 1, when: (rows) => new Set(rows.map((r) => r.M_Msun)).size > 1, cols: ['row', 'M_Msun', 'R_km', 'rhoc_g_cm3', 'Tm_K', 'onset_yr', 'onset_Teff_K', null, null, null] }] },
  });
  /* Star colors and spectra (2026-10-31): a second worksheet on Blackbody Radiation (U B V view), Spectra Explorer (Hydrogen in stars)
     and Stellar Evolution (Nearest and brightest); each demo sends to it from that view, or when opened with ?ws=<slug> */
  ASTRO.push('ubv-colors', 'hydrogen-in-stars', 'nearest-brightest'); ENABLED.push('ubv-colors', 'hydrogen-in-stars', 'nearest-brightest');
  Object.assign(FROM_DEMO, {
    /* Reading | T (K) | 10 000 K / T | Light through B ÷ light through V | B − V | U − B */
    'ubv-colors': { demo: 'Blackbody Radiation', cols: ['row', 'T_K', 'invT_1e4', 'B_over_V', 'B_V', 'U_B'] },
    /* Reading | T (K) | Spectral class | N₂/N₁ | N_II/N_I | N₂/N_total; readings at several electron pressures go to the second table:
       Reading | Pe (N/m²) | Balmer peak T (K) | log₁₀ Pe (typed) */
    'hydrogen-in-stars': { demo: 'Spectra Explorer', cols: ['row', 'T_K', 'spectral_class', 'n2_n1', 'nII_nI', 'n2_share'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && new Set(rows.map((r) => r.Pe_N_m2)).size > 1, cols: ['row', 'Pe_N_m2', 'peak_T_K', null] }] },
    /* Reading | Star | Set | Spectral type | V | M_V | B − V | d (pc) | V − M_V (typed) | log₁₀ d (typed) */
    'nearest-brightest': { demo: 'Stellar Evolution', cols: ['row', 'star', 'set', 'spect', 'V', 'M_V', 'B_V', 'd_pc', null, null] },
  });
  CURVE_TABLES_LATER.push(['hydrogen-in-stars', [0]]);   /* the n = 2 share against T rises and falls: read, not fitted */
  /* Group C astronomy labs (2026-10-31): second worksheets on Cosmic Distance Ladder (Main sequence fitting and Spectroscopic parallax;
     Cepheid photometry), Planet Temperatures (Galaxy view) and Finding Exoplanets (Two stars); each view sends to its own worksheet,
     or the demo opened with ?ws=<slug> does */
  ASTRO.push('main-sequence-fitting', 'cepheid-photometry', 'galactic-habitable-zone', 'eclipsing-binary');
  ENABLED.push('main-sequence-fitting', 'cepheid-photometry', 'galactic-habitable-zone', 'eclipsing-binary');
  Object.assign(FROM_DEMO, {
    /* Reading | Cluster | Shift m − M | d for this shift (pc) | Stars in the fit | Mean offset | Mean square offset; star readings go to the second table:
       Reading | Star | Type | V | B − V | Mean M | Spread of M | Nearby stars | m − M | Spectroscopic d (pc) | Parallax d (pc) | Ratio */
    'main-sequence-fitting': { demo: 'Cosmic Distance Ladder', cols: ['row', 'cluster', 'shift', 'd_pc', 'n', 'mean_mag', 'ms_mag2'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.rung === 'Spectroscopic parallax'), cols: ['row', 'star', 'spect', 'V', 'B_V', 'M_cal', 'M_sd', 'n_cal', 'mu', 'd_spec_pc', 'd_hip_pc', 'ratio'] }] },
    /* Reading | Night | t (d) | Comparison | V_C | N_V | N_C | Δm | V | σ_V | Raw | Seeing (px); one night at several apertures goes to the second table:
       Reading | Radius (px) | N_V | N_C | Δm | V | σ_V */
    'cepheid-photometry': { demo: 'Cosmic Distance Ladder', cols: ['row', 'night', 't_d', 'comp', 'V_comp', 'N_V', 'N_C', 'dm', 'V', 'sigma', 'raw', 'seeing_px'],
      alt: [{ table: 1, when: (rows) => rows.length > 1 && new Set(rows.map((r) => r.night)).size === 1 && new Set(rows.map((r) => r.r_px)).size > 1, cols: ['row', 'r_px', 'N_V', 'N_C', 'dm', 'V', 'sigma'] }] },
    /* Reading | R (kpc) | [Fe/H] | P_metals | P_safe | SN dose | P_SN | P_time | P; one distance at several birth times goes to the second table
       (Born (Gyr ago) first), readings that change an assumption to the third */
    'galactic-habitable-zone': { demo: 'Planet Temperatures and Habitable Zones', cols: ['row', 'R_kpc', 'FeH', 'P_metals', 'P_safe', 'SN_dose', 'P_SN', 'P_time', 'P'],
      alt: [
        { table: 2, when: (rows) => rows.length > 1 && ['p_Earth', 'g_dex_kpc', 't_life_Gyr'].some((k) => new Set(rows.map((r) => r[k])).size > 1), cols: ['row', 'p_Earth', 'g_dex_kpc', 't_life_Gyr', 'zone_R_kpc', 'zone_born_Gyr_ago', 'share_pct', 'older_pct'] },
        { table: 1, when: (rows) => rows.length > 1 && new Set(rows.map((r) => r.R_kpc)).size === 1 && new Set(rows.map((r) => r.born_Gyr_ago)).size > 1, cols: ['row', 'born_Gyr_ago', 'FeH', 'P_metals', 'P_safe', 'SN_dose', 'P_SN', 'P_time', 'P'] }] },
    /* Reading | t (h) | Phase | Brightness | v₁ (km/s) | v₂ (km/s) */
    'eclipsing-binary': { demo: 'Finding Exoplanets', cols: ['row', 't_h', 'phase', 'brightness', 'v1_km_s', 'v2_km_s'] },
  });
  CURVE_TABLES_LATER.push(['galactic-habitable-zone', [0, 1]]);   /* P against R and against birth time rise and fall: read, not fitted */
  /* GenEd astronomy demos (2026-11-17): Comets and Meteor Showers (no graph, so not in ASTRO) and Life in the Universe (graphs Table 1) */
  ASTRO.push('habitable-zones');
  ENABLED.push('comet-tails', 'habitable-zones');
  Object.assign(FROM_DEMO, {
    /* Table 1: Reading | Comet | Days from perihelion | r | Speed | Heading | Ion tail from straight out | Angle between ion tail and motion;
       several comets go to Table 2: Reading | Comet | q | Q | a (typed) | P | a^1.5 (typed); showers to Table 3 */
    'comet-tails': { demo: 'Comets and Meteor Showers', cols: ['row', 'comet', 'days', 'r_au', 'v_kms', 'heading', 'ion_tilt_deg', 'tail_motion_deg'],
      alt: [
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'shower'), cols: ['row', 'shower', 'parent', 'date', 'date_obs', 'meet_deg', 'v_air', 'v_obs'] },
        { table: 1, when: (rows) => rows.length > 1 && rows.every((r) => r.part === 'tails') && new Set(rows.map((r) => r.comet)).size > 1, cols: ['row', 'comet', 'q_au', 'Q_au', null, 'P_yr', null] }] },
    /* Table 1: Reading | Star | Sun's age | M | L | Inner edge | Outer edge | Lifetime | d | T | In the zone? | √L (typed);
       Drake readings go to Table 2: Reading | L | Born a year | N | Transmitting now | Spacing | Hello and an answer */
    'habitable-zones': { demo: 'Planet Temperatures and Habitable Zones (Life in the Universe)', cols: ['row', 'star', 'age_Gyr', 'M', 'L', 'hz_in', 'hz_out', 'life_Gyr', 'd_au', 'T_K', 'in_zone', null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'drake'), cols: ['row', 'L_yr', 'rate', 'N', 'now_sim', 'spacing_ly', 'hello_yr'] }] },
  });
  /* Group B GenEd astronomy demos (2026-11-17): Star Birth, Between the Stars, Neutron Stars and Pulsars, and the binary star views of
     Finding Exoplanets. Each demo's Readings carry a mode, which picks the table. */
  ASTRO.push('star-formation', 'pulsar-spin', 'interstellar-medium', 'binary-masses'); ENABLED.push('star-formation', 'pulsar-spin', 'interstellar-medium', 'binary-masses');
  Object.assign(FROM_DEMO, {
    /* Table 1: Reading | Setup | T | n | P | M_J | M/M_J | Who wins | T^1.5 (typed); Protostar and disk readings go to Table 2:
       Reading | D | D₀/D | Spin period | Orbit period | (D₀/D)² (typed); Ignition readings to Table 3 */
    'star-formation': { demo: 'Star Birth', cols: ['row', 'setup', 'T_K', 'n_cm3', 'P_Pa', 'MJ_Msun', 'M_over_MJ', 'wins', null],
      alt: [
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Protostar and disk'), cols: ['row', 'D_AU', 'shrink', 'spin_yr', 'orbit_yr', null] },
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Ignition'), cols: ['row', 'setup', 'M_Msun', 'M_Jup', 'fusion_MK', 'peak_MK', 'star', 'limit_Msun'] }] },
    /* Table 1: Reading | R | f | P | B | Density | f² (typed); Lighthouse readings go to Table 2: Reading | Setup | α | ζ | P | Pulses each turn |
       Pulse width; Spin down readings to Table 3: Reading | Setup | Age | P | Ṗ | Energy lost (W) | (L☉) */
    'pulsar-spin': { demo: 'Neutron Stars and Pulsars', cols: ['row', 'R_km', 'shrink', 'P_s', 'B_T', 'rho_kg_m3', null],
      alt: [
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Lighthouse'), cols: ['row', 'setup', 'alpha_deg', 'zeta_deg', 'P_s', 'pulses', 'width1_deg'] },
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Spin down'), cols: ['row', 'setup', 'age_yr', 'P_s', 'Pdot', 'Edot_W', 'Edot_Lsun'] }] },
    /* Table 1: Reading | Setup | L | N_H | A_V | Visible f | Blue | Distance × | 1/√f (typed); Nebulae readings go to Table 2: Reading | Setup |
       Star T | Ionizing photons | R_S | Cloud radius | Looks like; 21 cm readings to Table 3: Reading | Setup | Atoms | Flips/s | v | f | Shift */
    'interstellar-medium': { demo: 'Between the Stars', cols: ['row', 'setup', 'L_ly', 'NH_cm2', 'AV_mag', 'f_V', 'f_B', 'd_factor', null],
      alt: [
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Nebulae'), cols: ['row', 'setup', 'T_K', 'Q_per_s', 'RS_ly', 'Rc_ly', 'looks'] },
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === '21 cm line'), cols: ['row', 'setup', 'atoms', 'flips_per_s', 'v_km_s', 'f_MHz', 'shift_kHz'] }] },
    /* Table 1: Reading | System | a | P (yr) | a₁ | a₂ | a³/P² (typed) | a₁/a₂ (typed); a series of one system goes to Table 2:
       Reading | t | λ₁ | λ₂ | v₁ | v₂ */
    'binary-masses': { demo: 'Finding Exoplanets (Two stars)', cols: ['row', 'system', 'a_AU', 'P_yr', 'a1_AU', 'a2_AU', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 1 && new Set(rows.map((r) => r.system)).size === 1, cols: ['row', 't_h', 'lam1_nm', 'lam2_nm', 'v1_km_s', 'v2_km_s'] }] },
  });
  /* Group D astronomy worksheets (2026-11-17): The Fate of the Universe, Gravitational Waves, Equivalence and Tests of Gravity.
     The first table of each is graphed; the other tables are typed from the readouts. */
  ASTRO.push('cosmic-fate', 'black-hole-chirp', 'equivalence-principle');
  ENABLED.push('cosmic-fate', 'black-hole-chirp', 'equivalence-principle');
  Object.assign(FROM_DEMO, {
    /* Reading | t | a | z | Matter density | Dark energy density | Speeding up? | (1 + z)³ typed */
    'cosmic-fate': { demo: 'The Big Bang and the Fate of the Universe (From today to the end)', cols: ['row', 't_Gyr', 'a', 'z', 'matter', 'dark_energy', 'speeding_up', null] },
    /* Reading | Pair | m₁ | m₂ | M | Chirp mass | Last stable orbit f | Ringdown f | Time from 20 Hz | Final black hole | 1/M typed */
    'black-hole-chirp': { demo: 'Gravitational Waves', cols: ['row', 'pair', 'm1', 'm2', 'M_total', 'Mc', 'f_lso_Hz', 'f_ring_Hz', 't_lso_ms', 'M_final', null] },
    /* Reading | Rocket's a | Mass | Earth scale (N) | Rocket scale (N) | Rocket scale (kg) | Earth fall time | Rocket fall time */
    'equivalence-principle': { demo: 'Equivalence and Tests of Gravity', cols: ['row', 'a_rocket', 'mass_kg', 'earth_N', 'rocket_N', 'rocket_kg', 'earth_t_s', 'rocket_t_s'] },
  });
  /* Group A GenEd astronomy demos (2026-11-17): Inside the Sun, The Sun: Surface and Cycle, Starlight, Spectral Classes. Each graphs Table 1. */
  ASTRO.push('star-lifetimes', 'sunspot-cycle', 'star-census', 'stellar-temperature'); ENABLED.push('star-lifetimes', 'sunspot-cycle', 'star-census', 'stellar-temperature');
  Object.assign(FROM_DEMO, {
    /* Reading | Star | M | L | Lifetime | M/L (typed) */
    'star-lifetimes': { demo: 'Inside the Sun', cols: ['row', 'star', 'M_Msun', 'L_Lsun', 'lifetime_Gyr', null] },
    /* Reading | Date | Date (year) | Cycle | Sunspot number that month | Smoothed */
    'sunspot-cycle': { demo: 'The Sun: Surface and Cycle', cols: ['row', 'date', 'date_yr', 'cycle', 'sn_month', 'sn_smoothed'] },
    /* Reading | r | Stars within r | Red dwarfs | More luminous than the Sun | r³ (typed) */
    'star-census': { demo: 'Starlight', cols: ['row', 'r_pc', 'stars', 'M_dwarfs', 'luminous', null] },
    /* Reading | T | Class | Peak wavelength | Ca II | Ca III | Hydrogen on level 2 | 1/T (typed) */
    'stellar-temperature': { demo: 'Spectral Classes', cols: ['row', 'T_K', 'class', 'peak_nm', 'CaII_pct', 'CaIII_pct', 'H_level2_per_billion', null] },
  });
  /* Group C GenEd astronomy worksheets (2026-11-17): The Milky Way and Spiral Arms (since 2026-12-29 the first part of The Milky Way and Galaxy Rotation Curves), Galaxy Collisions (no graph, so not in ASTRO),
     Active Galaxies and Quasars, Galaxy Clusters and Dark Matter. The other tables are typed from the readouts, except the jet table. */
  ASTRO.push('galaxy-center', 'quasar-engine', 'cluster-dark-matter');
  ENABLED.push('galaxy-center', 'galaxy-tides', 'quasar-engine', 'cluster-dark-matter');
  Object.assign(FROM_DEMO, {
    /* Reading | r (ly) | v | One lap t (million yr) | a (AU) | P (yr) | M inside the orbit | Ghost speed */
    'galaxy-center': { demo: 'The Milky Way and Galaxy Rotation Curves (Our galaxy)', cols: ['row', 'r_ly', 'v_km_s', 'lap_Myr', 'a_AU', 'P_yr', 'M_Msun', 'ghost_km_s'] },
    /* Reading | Setup | Blue mass (× gold) | Closest approach set | Time at the end | Closest approach | When | Near ÷ far pull | Gold in tails | Blue in tails | Blue nearer the gold center */
    'galaxy-tides': { demo: 'Galaxy Collisions', cols: ['row', 'setup', 'mass_ratio', 'q_kpc', 't_Myr', 'closest_kpc', 'closest_t_Myr', 'pull_closest', 'gold_tail_pct', 'blue_tail_pct', 'blue_stolen'] },
    /* Table 1: Reading | M | ṁ | η | L (W) | L (L☉) | L_Edd | L ÷ L_Edd; jet readings go to Table 3:
       Reading | Real speed | θ | Arrivals a year's light apart | Distance across the sky | Apparent speed */
    'quasar-engine': { demo: 'Active Galaxies and Quasars', cols: ['row', 'M_Msun', 'mdot_Msun_yr', 'eta_pct', 'L_W', 'L_Lsun', 'LEdd_W', 'L_over_LEdd'],
      alt: [{ table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.theta_deg != null), cols: ['row', 'beta', 'theta_deg', 'arrive_yr', 'sky_ly', 'v_app_c'] }] },
    /* Reading | True mass | What pulls | Time | Galaxies inside 2,000 kpc | σ | v = √2σ | M = v²R/G | Mass in stars | σ² (typed) */
    'cluster-dark-matter': { demo: 'Galaxy Clusters and Dark Matter', cols: ['row', 'M_true', 'pulls', 't_Myr', 'n', 'sigma_km_s', 'v_km_s', 'M_zwicky', 'M_stars', null] },
  });
  /* ==ASTRO END== */
  /* ==ASTRO 2203 START== Intro level worksheets written for Astro 2203 (astro-2203.html, 2026-10-25). Each opens its demo with
     ?ws=<slug>, so the demo's Export to worksheet sends here (VD.ws in demos/lib/vd.js). INTRO_GRAPHS: those that graph a table. */
  const INTRO = ['intro-solar-system-formation', 'intro-seasons', 'intro-kepler', 'intro-gravity', 'intro-scale', 'intro-moon', 'intro-precession', 'intro-stellarium-sky', 'intro-celestial-sphere',
    'intro-telescope', 'intro-resolution', 'intro-mirrors', 'intro-blackbody', 'intro-spectra', 'intro-em-spectrum', 'intro-planet-temperatures'];
  const INTRO_GRAPHS = ['intro-kepler', 'intro-gravity', 'intro-scale', 'intro-precession', 'intro-telescope', 'intro-planet-temperatures', 'intro-celestial-sphere'];   /* intro-scale and intro-stellarium-sky are typed by hand (no Export) */
  INTRO.push('intro-retrograde'); INTRO_GRAPHS.push('intro-retrograde'); /* Retrograde Motion and World Models demo, 2026-10-25 */
  INTRO.push('intro-retrograde-venus'); INTRO_GRAPHS.push('intro-retrograde-venus'); /* split from intro-retrograde, 2026-11-16 */
  INTRO.push('intro-resonances'); /* Orbital Resonances demo, 2026-10-25 */
  INTRO.push('intro-craters', 'intro-mars-ages'); /* Craters, Cooling and Surface Ages demo, 2026-10-25 */
  INTRO.push('intro-inside-a-planet');
  INTRO.push('intro-giant-planets'); INTRO_GRAPHS.push('intro-giant-planets'); /* Giant Planets, Rings and Moons demo, 2026-10-25 */
  INTRO_GRAPHS.push('intro-inside-a-planet');
  INTRO.push('intro-exoplanets'); /* Finding Exoplanets demo, 2026-10-26 */
  /* Reading | System | Star mass | Star radius | Planet radius | Planet mass | Period | Time from mid transit | Brightness drop | Star velocity | (ratio)² typed */
  INTRO.push('intro-tides'); /* Tides demo, 2026-10-26: Reading | Moon's distance | Pull | Tidal near | Tidal far; the second table typed */
  FROM_DEMO['intro-tides'] = { demo: 'Tides', cols: ['row', 'd_RE', 'pull_um_s2', 'tidal_near_um_s2', 'tidal_far_um_s2'] };
  /* Reasons for Seasons, Sidereal and solar days and Sundial and clock (2026-10-31). Days: Reading | Planet | Time (h) | Turns against the
     star | Noons | Sidereal day (h) | Year (days) | Solar day (typed). Sundial: Reading | Date | Sundial against the clock (min) | Solar day − 24 h (s) | δ (°) */
  INTRO.push('intro-sidereal-day');
  FROM_DEMO['intro-sidereal-day'] = { demo: 'Sun, Earth and Moon', cols: ['row', 'planet', 'time (h)', 'turns against the star', 'noons', 'sidereal day (h)', 'year (days)', null],
    alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.date != null && r.date !== ''), cols: ['row', 'date', 'equation of time (min)', 'solar day − 24 h (s)', 'declination (°)'] }] };
  /* The Sky and the Celestial Sphere, Real distances (2026-10-31): Reading | Constellation | Star | V | Distance (ly) | M | Visible light (Sun = 1) */
  INTRO.push('intro-constellations-3d');
  FROM_DEMO['intro-constellations-3d'] = { demo: 'The Sky and the Celestial Sphere', cols: ['row', 'con', 'star', 'V', 'dist_ly', 'M', 'L_sun'] };
  INTRO.push('intro-lagrange'); /* Lagrange Points demo, 2026-10-26 */
  FROM_DEMO['intro-lagrange'] = { demo: 'Lagrange Points', cols: ['row', 'system', 'mu', 'L1_a', 'L2_a', 'L2_efold_P', (r) => (r.L4 === 'stable' ? 'yes' : 'no'), 'L4_lib_P', 'L4_efold_P'] };
  INTRO.push('intro-parallax'); INTRO_GRAPHS.push('intro-parallax'); /* Cosmic Distance Ladder, rung 1, 2026-10-26 */
  /* Reading | Star | Instrument | d | p | 2p | ruler s | 2000/s | uncertainty | 1/d typed */
  FROM_DEMO['intro-parallax'] = { demo: 'Cosmic Distance Ladder', cols: ['row', 'star', 'inst', 'd_pc', 'p_mas', 'shift_mas', 's_mas', 'd_ruler_pc', 'unc_pct', null] };
  INTRO.push('intro-atmospheres'); INTRO_GRAPHS.push('intro-atmospheres'); /* Gas in a Box, 2026-10-26: Reading | Gas | m | T | 2D rms | 3D rms | 1/sqrt(m) typed; the second table typed */
  FROM_DEMO['intro-atmospheres'] = { demo: 'Gas in a Box', cols: ['row', 'gas', 'm_u', 'T_K', 'rms_m_s', 'rms3_m_s', null] };
  FROM_DEMO['intro-exoplanets'] = { demo: 'Finding Exoplanets', cols: ['row', 'system', 'Ms_Msun', 'Rs_Rsun', 'Rp_RE', 'Mp_ME', 'P_d', 't_h', 'drop_ppm', 'v_m_s', null] };
  /* Telescope Aberrations, 2026-11-01. Mirror shape: Reading | Telescope | N | Focus (mm) | Strehl | Half light (″) | Wavefront error (waves).
     Coma and color readings (every row from that part) go to the second and third tables (air and mysteries: intro-seeing) */
  INTRO.push('intro-aberrations'); INTRO_GRAPHS.push('intro-aberrations');
  FROM_DEMO['intro-aberrations'] = { demo: 'Telescope Aberrations', cols: ['row', 'telescope', 'N', 'focus_mm', 'strehl', 'hpd_arcsec', 'rms_waves'],
    alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'coma'), cols: ['row', 'field_arcmin', 'corrector', 'strehl', 'hpd_arcsec'] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'color'), cols: ['row', 'telescope', 'lam_nm', 'focus_mm', 'strehl', 'hpd_arcsec'] }] };
  INTRO.push('intro-seeing');   /* Telescope Aberrations, split from intro-aberrations 2026-11-16: the air table, then the mystery table typed by hand */
  FROM_DEMO['intro-seeing'] = { demo: 'Telescope Aberrations', cols: ['row', 'D_mm', 'filter', 'ao', 'exposure', 'strehl', 'hpd_arcsec', 'dl_arcsec'] };
  ENABLED.push(...INTRO);
  /* Craters, Cooling and Surface Ages: one table per part, picked by the mode the rows were recorded in */
  const CR_IMPACT = ['row', 'body', 'L_km', 'v_km_s', 'D_km', 'form'], CR_COUNT = ['row', 'surface', 'D_km', 'N', 'area_km2', 'per_km2', 'age_Gyr'],
    CR_COOL = ['row', 'planet', 'R_km', 't_Gyr', 'T_K', 'q_mW_m2', 'lid_km'], crAll = (m) => (rows) => rows.length > 0 && rows.every((r) => r.mode === m);
  Object.assign(FROM_DEMO, {
    /* Reading | Target | Asteroid diameter L (km) | Speed (km/s) | Crater diameter D (km) | Shape; then the counts; then the cooling */
    'intro-craters': { demo: 'Craters, Cooling and Surface Ages', cols: CR_IMPACT, alt: [{ table: 1, when: crAll('Count'), cols: CR_COUNT }, { table: 2, when: crAll('Cooling'), cols: CR_COOL }] },
    /* Reading | Surface | Count craters at least (km) | Craters counted N | Area (km²) | Craters per km² | Age from the clock (Gyr); then impacts; then cooling */
    'intro-mars-ages': { demo: 'Craters, Cooling and Surface Ages', cols: CR_COUNT, alt: [{ table: 1, when: crAll('Impact'), cols: CR_IMPACT }, { table: 2, when: crAll('Cooling'), cols: CR_COOL }] },
  });
  Object.assign(FROM_DEMO, {
    /* Reading | Cloud radius (AU) | Cloud turns once every (million years) | Disk radius (AU) | Disk edge goes around once every (years) | Spin up.
       The other stages go to their own tables: frost line (table 2), planets grow (table 3); the iron cores stage has no table since 2026-11-16 */
    'intro-solar-system-formation': { demo: 'Building a Solar System', cols: ['row', 'r0_AU', 'P0_Myr', 'rdisk_AU', 'Pdisk_yr', null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.stage === 'disk'), cols: ['row', 'L_Lsun', 'r_AU', 'T_K', 'solids', 'frost_AU'] },
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.stage === 'planets'), cols: ['row', 'f', 'gas_Myr', 't_Myr', 'rock_Me', 'ice_Me', 'ice_AU', 'giants'] }] },
    /* Reading | Date | Noon Sun altitude (°) | Day length (h) | Earth to Sun distance (AU) | Daily sunlight (W/m²) */
    'intro-seasons': { demo: 'Sun, Earth and Moon', cols: ['row', 'date', 'alt_deg', 'day_h', 'r_AU', 'Q_W_m2'] },
    'intro-gravity': { demo: 'Gravity Near Earth', cols: ['row', (r) => r.planet + (r.rotation === 'off' ? ', not rotating' : ''), 'h_km', 'r_Mm', 'g_grav_m_s2', 'g_eff_m_s2', null, null] },
    /* Reading | Date | Days since the first reading | λ (°) | Direction of motion | Elongation (°) | Distance from Earth (AU) | Event */
    'intro-retrograde': { demo: 'Retrograde Motion and World Models', cols: ['row', 'date', 'days', 'lambda_deg', 'motion', 'elong_deg', 'dist_AU', 'event'] },
    /* Reading | World model | Date | Elongation (°) | Lit (%) | Size compared with its smallest | Phase (split from intro-retrograde, 2026-11-16) */
    'intro-retrograde-venus': { demo: 'Retrograde Motion and World Models', cols: ['row', 'model', 'date', 'elong_deg', 'lit_pct', 'size_rel', 'phase'] },
    /* Reading | Moon | Distance a (planet radii) | Period P (days) | Density (g/cm³) | a³ | P²; Planets, Rings and Io readings (every row
       from that view) go to the Planets, Rings and Io tables */
    'intro-giant-planets': { demo: 'Giant Planets, Rings and Moons', cols: ['row', (r) => `${r.object} (${r.planet || ''})`, 'a_Rp', 'P_d', 'rho_gcc', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Planets'), cols: ['row', 'object', 'M_earth', 'R_earth', 'rho_gcc', 'rot_h', 'f_pct', 'tilt_deg'] },
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Rings'), cols: ['row', 'planet', 'rho_moon_gcc', 'd_Rp', 'roche_Rp', 'orbits', 'piece_pct'] },
        { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'Io'), cols: ['row', 'e', 'heat_W', 'flux_W_m2'] }] },
    'intro-kepler': { demo: 'Kepler Orbits', cols: [(r) => r.preset || 'custom launch', 'ruler_r1_AU', 'ruler_r2_AU', 'timer_T_yr', null, null, null, null] },
    /* Reading | Time from start (d) | Days since new moon | Elongation (°) | Illuminated (%) | Moonrise (h) | Moonset (h) | Sun to nearest node (°) | Moon above or below Earth's orbit β (°) | Eclipse */
    'intro-moon': { demo: 'Sun, Earth and Moon', cols: ['row', 't_d', 'days', 'E_deg', 'lit_pct', 'rise_h', 'set_h', 'node_dist_deg', 'beta_deg', 'eclipse'] },
    /* Reading | Wheel | Start | Spin (rpm) | Distance from the post d (m) | Time for one turn around the post (s) */
    'intro-precession': { demo: 'Gyroscope Precession', cols: ['row', 'wheel', 'start', 'spin_rpm', 'd_m', 'P_s'] },
    /* The Sky and the Celestial Sphere: two tables, chosen by what the series recorded (the Moon and pole parts are written down,
       not exported; an export of them goes to the second table). Polaris: Reading | Place | φ (°) | Altitude (°) | δ (°).
       Other stars and the Sun: Reading | Object | δ (°) | Highest (°) | Through a day */
    'intro-celestial-sphere': { demo: 'The Sky and the Celestial Sphere', cols: ['row', 'place', 'lat_deg', 'alt_deg', 'dec_deg'],
      alt: [
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.obj !== 'Polaris'), cols: ['row', 'obj', 'dec_deg', 'hi_deg', 'status'] }] },
    /* Topic 4, telescopes and light. Reading | f₁ (cm) | f₂ (cm) | D (cm) | M | Exit pupil (mm) | Light from a star | True field (°) | D² (typed) */
    'intro-telescope': { demo: 'Build a Microscope or Telescope', cols: ['row', 'f_obj_cm', 'f_eye_cm', 'D_obj_cm', 'M', 'exit_pupil_mm', 'gather', 'true_field_deg', null] },
    /* Reading | Setup | λ (nm) | D (m) | Distance between the stars (ly) | Angle (µrad) | I/I₀ midway | 1.22 λ/D (typed) */
    'intro-resolution': { demo: 'Circular Apertures and Resolution', cols: ['row', 'setup', 'lam_nm', 'D_m', 'sep_ly', 'sep_urad', 'I_rel', null] },
    /* Reading | Element | Material | λ (nm) | Focal length f (cm) */
    'intro-mirrors': { demo: 'Optics Bench', cols: ['row', 'element', 'material', 'lam_nm', 'f_cm'] },
    /* Reading | T (K) | Peak wavelength (nm) | Light from each square meter (W/m²) | Visible share (%) | Spectral class | Color */
    'intro-blackbody': { demo: 'Blackbody Radiation', cols: ['row', 'T_K', 'peak_nm', 'flux_W_m2', 'visible_percent', 'spectral_class', 'color'] },
    /* Reading | Source | Wavelength (nm) | Ion */
    'intro-spectra': { demo: 'Spectra Explorer', cols: ['row', 'source', 'lambda_nm', 'ion'] },
    /* Reading | Band | f (Hz) | λ (m) | λ × f (typed) */
    'intro-em-spectrum': { demo: 'Electromagnetic Waves', cols: ['row', 'band', 'f_Hz', 'lambda_m', null] },
    /* Reading | Planet | Distance d (AU) | 1/d² (1/AU²) | Starlight S (W/m²) | Albedo | Temperature, no greenhouse (K) | Surface temperature in the model (K) | Measured temperature (K) */
    'intro-planet-temperatures': { demo: 'Planet Temperatures and Habitable Zones', cols: ['row', 'body', 'd_AU', 'inv_d2', 'S_W_m2', 'albedo', 'T_bare_K', 'T_surf_K', 'T_meas_K'] },
    /* Run | Setup | Starting a (AU) | P_Jupiter/P | Years run | Largest e | Crossed Mars's orbit (year). The Gaps table is typed by hand.
       Kuiper belt readings (the planet is Neptune): Run | Setup | Starting a | P/P_Neptune | Years run | Closest to Neptune (AU) | Thrown out (year).
       Finding Neptune readings: Trial | Setup | Planet X distance (AU) | mass (Earths) | position on 1846 Sep 23 (°) | Leftover drift rms (″) */
    'intro-resonances': { demo: 'Orbital Resonances', cols: ['row', 'setup', 'a0_AU', 'ratio', 't_yr', 'emax', 'out_yr'],
      alt: [
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.planet === 'Neptune'), cols: ['row', 'setup', 'a0_AU', 'ratio', 't_yr', 'dmin_AU', 'out_yr'] },
        { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.rms_arcsec !== undefined && r.rms_arcsec !== ''), cols: ['row', 'setup', 'X_a_AU', 'X_mass_ME', 'X_lon_deg', 'rms_arcsec'] }] },
    /* Topics 6 to 8, Inside a Planet. Part 1 (one planet): Reading | Planet | Core radius (km) | Core share of the volume (%) | Model mean
       density | Model C/MR². Part 2 (several planets): Reading | Planet | Core radius | Core share of the mass (%) | Model C/MR² | Measured C/MR².
       Part 3 (convection): Reading | Setup | Time | Surface speed | Heat out | Mean mantle temperature | Rising plumes | The lid.
       Part 4 (floating crust): Reading | Block | Crust thickness | Crust density | Height above the mantle | Root below */
    'intro-inside-a-planet': { demo: 'Inside a Planet', cols: ['row', 'planet', 'core_km', 'core_volume_pct', 'rho_mean_model', 'k_model'],
      alt: [
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'convection'), cols: ['row', 'setup', 'time_Myr', 'surface_cm_yr', 'heat_out', 'mantle_T_pct', 'plumes', 'lid'] },
        { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'crust'), cols: ['row', 'block', 'thickness_km', 'density', 'above_km', 'root_km'] },
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'layers') && new Set(rows.map((r) => r.planet)).size > 1, cols: ['row', 'planet', 'core_km', 'core_mass_pct', 'k_model', 'k_measured'] }] },
  });
  /* ==ASTRO 2203 END== */
  /* ==MEDICAL PHYSICS START== Upper level worksheets for the Medical Physics module (medical-physics.html, 2026-10-25): calculus, cited data
     tables and uncertainties. Each opens its demo with ?ws=<slug>. */
  const MEDPHYS = ['mp-kerma-equilibrium', 'mp-proton-calibration'];
  ENABLED.push(...MEDPHYS);
  Object.assign(FROM_DEMO, {
    /* Reading | Depth z (cm) | K_col (Gy) | Model dose D (Gy) | D/K_col | Monte Carlo dose (Gy) | its uncertainty (Gy) | ln(D_MC/1 Gy), typed */
    'mp-kerma-equilibrium': { demo: 'Dosimetry: Kerma, Equilibrium and the Ion Chamber', cols: ['row', 'z_cm', 'Kcol_Gy', 'D_Gy', 'ratio', 'DMC_Gy', 'uMC_Gy', null] },
    /* Reading | Voltage V (V) | 1/V (1/kV) | Reading M (nC) | 1/M (1/nC); the Calibration view's readings (every row from it) go to the
       second table: Reading | Beam | Voltage (V) | Polarity | Reading M (nC) | Water temperature (°C) | Pressure (kPa) */
    'mp-proton-calibration': { demo: 'Dosimetry: Kerma, Equilibrium and the Ion Chamber', cols: ['row', 'V', 'inv_V', 'M_nC', 'inv_M'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'Calibration'), cols: ['row', 'beam', 'V', 'pol', 'M_nC', 'T_C', 'P_kPa'] }] },
  });
  /* ==MEDICAL PHYSICS END== */
  /* ==MEDICAL PHYSICS photon interactions START== Photon Interactions in Matter (medical-physics.html, 2026-10-25). One table per view, picked
     by the mode the rows were recorded in; Coefficients readings of several elements go to the Z dependence table. */
  const PI_ALL = (mode) => (rows) => rows.length > 0 && rows.every((r) => r.mode === mode);
  ENABLED.push('mp-photon-interactions', 'mp-photon-interactions-beams'); /* graphed on every table: see GRAPHS and GRAPH_EVERY_TABLE below */
  Object.assign(FROM_DEMO, {
    /* Reading | Material | hν (keV) | coh | incoh | photo | pair | μ/ρ | μ_tr/ρ | μ_en/ρ | g (all cm²/g); then Z dependence, Which wins, Beam, Hardening */
    'mp-photon-interactions': { demo: 'Atoms, X-Rays and Photons in Matter (Photons in matter)', cols: ['row', 'material', 'E_keV', 'coh', 'incoh', 'photo', 'pair', 'mu_rho', 'mu_tr', 'mu_en', 'g'],
      alt: [
        { table: 1, when: (rows) => PI_ALL('Coefficients')(rows) && rows.every((r) => r.Z !== '') && new Set(rows.map((r) => r.Z)).size > 1, cols: ['row', 'material', 'Z', 'E_keV', 'photo_b_atom', 'incoh_b_electron', 'lnZ', 'ln_photo'] }] },
    /* Photon Beams in Matter (split 2026-11-16): Beam readings fill the first table, Hardening readings the second */
    'mp-photon-interactions-beams': { demo: 'Atoms, X-Rays and Photons in Matter (Photons in matter)', cols: ['row', 'material', 'E_keV', 't_cm', 'mut', 'N', 'T_narrow', 'T_se', 'lnT', 'K_rel', 'K_se', 'B', 'B_se'],
      alt: [{ table: 1, when: PI_ALL('Hardening'), cols: ['row', 'kVp', 'al_mm', 'filter', 'hvl_in', 'hvl1_mm', 'hvl2_mm', 'h', 'Emean_keV', 'Eeff_keV', 'K_uGy_mAs'] }] },
  });
  /* ==MEDICAL PHYSICS photon interactions END== */
  /* ==MEDICAL PHYSICS radiobiology START== Radiobiology: Cell Survival and Fractionation (medical-physics.html, 2026-10-26). One table per view,
     picked by the mode the rows were recorded in; Survival readings at one dose and several oxygen pressures go to the oxygen table. */
  const RB_ALL = (mode) => (rows) => rows.length > 0 && rows.every((r) => r.mode === mode);
  ENABLED.push('mp-radiobiology', 'mp-radiobiology-fractionation'); /* graphed on every table: see GRAPHS and GRAPH_EVERY_TABLE below */
  Object.assign(FROM_DEMO, {
    /* Reading | Cells | pO₂ | D | S air | ln S air | S anoxic | ln S anoxic | OER; then Oxygen, Assay, Fractionation, RBE */
    'mp-radiobiology': { demo: 'Radiobiology: Cell Survival and Fractionation', cols: ['row', 'cells', 'pO2_mmHg', 'D_Gy', 'SF_air', 'lnSF_air', 'SF_anoxic', 'lnSF_anoxic', 'OER'],
      alt: [
        { table: 1, when: (rows) => RB_ALL('Survival')(rows) && new Set(rows.map((r) => r.pO2_mmHg)).size > 1, cols: ['row', 'pO2_mmHg', 'D_Gy', 'SF_pO2', 'lnSF_pO2', 'OER_pO2'] },
        { table: 2, when: RB_ALL('Assay'), cols: ['row', 'cells', 'D_Gy', 'N_seeded', 'c1', 'c2', 'c3', 'mean', 'PE', 'SF', 'SF_se', 'lnSF', 'lnSF_se'] }] },
    /* Radiobiology: Fractionation and Proton RBE (split 2026-11-16): Fractionation readings fill the first table, RBE readings the second */
    'mp-radiobiology-fractionation': { demo: 'Radiobiology: Cell Survival and Fractionation', cols: ['row', 'n', 'd_Gy', 'D_Gy', 'BED_10', 'EQD2_10', 'BED_3', 'EQD2_3', 'BED_1_5', 'EQD2_1_5', 'late_fixed'],
      alt: [{ table: 1, when: RB_ALL('RBE'), cols: ['row', 'LET', 'D_Gy', 'ab_x', 'RBE_max', 'RBE_min', 'RBE', 'D_RBE', 'D_11'] }] },
  });
  /* ==MEDICAL PHYSICS radiobiology END== */
  /* ==MEDICAL PHYSICS small additions START== Worksheets on existing demos for the Medical Physics module (medical-physics.html, 2026-10-25). Each demo sends its
     readings here when its medical physics mode is on (the generator, filtration, the broad beam, absorption). */
  const MP_SMALL = ['mp-technetium-generator', 'mp-x-ray-filtration', 'mp-shielding-barrier', 'mp-ultrasound-attenuation'];
  MEDPHYS.push(...MP_SMALL); ENABLED.push(...MP_SMALL);
  Object.assign(FROM_DEMO, {
    /* Ingrowth: Reading | t (h) | ⁹⁹Mo | ⁹⁹ᵐTc | ln N_P, Bateman N_D, pull, A_D/A_P (typed). Daily elutions, the series whose every
       reading follows an elution: Reading | Elution time | ⁹⁹Mo at the elution | ⁹⁹ᵐTc eluted | Y N_P, eluted/N_P (typed) */
    'mp-technetium-generator': { demo: 'Radioactive Decay (generator)', cols: ['row', 't', 'parent', 'daughter', null, null, null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.eluted_last !== ''), cols: ['row', 'last_elution_t', 'parent', 'eluted_last', null, null] }] },
    /* Attenuation curve: Reading | V (kV) | filtration (mm Al) | sheets (mm Al) | K/K₀ | ln (typed). Beam survey, a series whose beams
       differ: Reading | V | Al | Cu | HVL₁ | HVL₂ | mean energy | HVL₁/HVL₂, minimum (typed) */
    'mp-x-ray-filtration': { demo: 'Atoms, X-Rays and Photons in Matter (filtration)', cols: ['row', 'V_kV', 'filter_Al_mm', 'absorber_Al_mm', 'chamber', null],
      alt: [{ table: 1, when: (rows) => new Set(rows.map((r) => [r.V_kV, r.filter_Al_mm, r.filter_Cu_mm].join())).size > 1, cols: ['row', 'V_kV', 'filter_Al_mm', 'filter_Cu_mm', 'hvl1_mm', 'hvl2_mm', 'mean_keV', null, null] }] },
    /* Transmission: Reading | shield | x | narrow | broad | buildup | ln T broad, ln T narrow (typed). Barrier, a series whose barrier
       inputs differ: Reading | N | t | T | P | patient | weekly dose | B | lead broad | lead narrow */
    'mp-shielding-barrier': { demo: 'Nuclear Reactions and Binding Energy (broad beam)', cols: ['row', 'shield', 'x_cm', 'rate_narrow_uSv_h', 'rate_uSv_h', 'buildup', null, null],
      alt: [{ table: 1, when: (rows) => new Set(rows.map((r) => [r.patients_wk, r.t_h, r.T, r.P_mSv_wk, r.patient].join())).size > 1, cols: ['row', 'patients_wk', 't_h', 'T', 'P_mSv_wk', 'patient', 'week_mSv', 'B_needed', 'lead_broad_mm', 'lead_narrow_mm', 'concrete_broad_cm'] }] },
    /* Reading | setup and frequency | muscle depth | cursor time | echo level | TGC | 2d (typed); Table 2 is typed from the fits */
    'mp-ultrasound-attenuation': { demo: 'Ultrasound: Echoes and Blood Flow (absorption)', cols: ['row', (r) => `${r.setup}, ${r.f0_MHz} MHz`, 'depth_cm', 'cursor_time_us', 'level_dB', 'tgc', null] },
  });
  /* ==MEDICAL PHYSICS small additions END== */
  /* ==MEDICAL PHYSICS: CHARGED PARTICLES AND PROTON QA START== upper level worksheets (medical-physics.html, 2026-10-25), opened with
     ?ws=<slug>. Charged Particles in Matter: graph readings (Stopping power and Range views) fill the first table, beam readings the second. */
  const MED_CP = ['mp-charged-particles', 'mp-charged-particles-bragg'];
  ENABLED.push(...MED_CP);
  Object.assign(FROM_DEMO, {
    'mp-charged-particles': { demo: 'Charged Particles and the Bragg Peak', cols: ['row', (r) => `${r.particle} in ${r.material}`, 'E_MeV', 'S_MeV_cm2_g', 'R_g_cm2', 'rsp', null, null] },
    /* The Bragg Peak and Slabs (split 2026-11-16): graph readings fill the first table, beam readings the second */
    'mp-charged-particles-bragg': { demo: 'Charged Particles and the Bragg Peak', cols: ['row', (r) => `${r.particle} in ${r.material}`, 'E_MeV', 'S_MeV_cm2_g', 'R_g_cm2', 'rsp'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'beam'),
        cols: ['row', (r) => `${r.particle} ${r.E_MeV} MeV` + (r.slab && r.slab !== 'none' ? `, ${r.slab_cm} cm ${r.slab}` : '') + (r.spread_pct && +r.spread_pct ? `, spread ${r.spread_pct} %` : '')
          + (r.straggling === 'off' ? ', no straggling' : '') + (r.nuclear === 'off' ? ', no nuclear reactions' : ''), 'depth_cm', 'dose_pct', 'E_mean_MeV'] }] },
  });
  /* The Bragg Peak: each view's readings fill their own table (one energy, spread out peak, protons and photons). */
  MED_CP.push('mp-bragg-peak'); ENABLED.push('mp-bragg-peak');
  Object.assign(FROM_DEMO, {
    'mp-bragg-peak': { demo: 'Charged Particles and the Bragg Peak', cols: ['row', (r) => `${r.E_MeV} MeV in ${r.medium}` + (r.spread_pct && +r.spread_pct ? `, spread ${r.spread_pct} %` : ''), 'depth_cm', 'dose_pct'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'spread out peak'),
        cols: ['row', (r) => `${r.from_cm} to ${r.to_cm} cm in ${r.medium}, ${r.layers} layers ${r.step_cm} cm apart`, 'weights', 'depth_cm', 'dose_pct'] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'protons and photons'),
        cols: ['row', (r) => `${r.from_cm} to ${r.to_cm} cm`, 'depth_cm', 'proton_pct', 'photon_pct'] }] },
  });
  /* Proton Therapy QA: daily QA runs, the mornings of a drift, and patient QA gamma results each fill their own table. */
  MED_CP.push('mp-proton-qa'); ENABLED.push('mp-proton-qa');
  Object.assign(FROM_DEMO, {
    'mp-proton-qa': { demo: 'Proton Therapy QA', cols: ['row', 'faults', 'E_MeV', 'output_pct', 'dR90_mm', 'spot_err_mm', 'dsigma_pct'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'drift'),
        cols: ['row', (r) => `${r.machine}, ${r.E_MeV} MeV`, 'day', 'output_pct', 'dR90_mm', 'spot_err_mm', 'dsigma_pct'] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'patient QA'),
        cols: ['row', (r) => { const a = []; if (+r.shift_mm) a.push(`shift ${r.shift_mm} mm`); if (+r.output_err_pct) a.push(`output ${r.output_err_pct} %`); if (+r.size_err_pct) a.push(`spot size ${r.size_err_pct} %`); if (+r.range_err_mm) a.push(`range ${r.range_err_mm} mm`); return `${r.target}: ${a.length ? a.join(', ') : 'none'}`; },
          'depth_cm', 'pass_3_3', 'pass_3_2', 'pass_2_2'] }] },
  });
  /* Shielding Rooms: CT rooms fill Table 1, linac walls Table 2, maze doors Table 3, proton rooms Table 4. */
  MED_CP.push('mp-shielding-rooms'); ENABLED.push('mp-shielding-rooms');
  Object.assign(FROM_DEMO, {
    'mp-shielding-rooms': { demo: 'Shielding Rooms', cols: ['row', (r) => `${r.kV} kV, ${r.body} body and ${r.head} head scans, ${r.area} T = ${r.T}, ${r.a_m} m`, 'B', 'lead_mm', 'steel_mm', 'concrete_mm', 'gypsum_mm'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'primary' || r.view === 'secondary'),
        cols: ['row', (r) => `${r.MV} MV ${r.view}` + (+r.IMRT_pct ? `, ${r.IMRT_pct} % IMRT` : ''), 'B', 'concrete_cm', 'steel_cm', 'lead_cm'] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'door'),
        cols: ['row', (r) => (+r.bpe_cm || +r.lead_cm ? `${r.bpe_cm} cm polyethylene, ${r.lead_cm} cm lead` : 'none'), 'maze_m', 'neutrons_mSv', 'log10_n', 'gammas_mSv', 'door_mSv'] },
      { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'proton'),
        cols: ['row', 'patients', 'protons', 'lnN', 'B', 'concrete_cm'] }] },
  });
  /* CT Numbers and Proton Range: scan readings (one row per insert) fill the first table, the reference tissues the second, mystery
     slabs the third and plans the fourth. The last columns of the first two tables are typed. */
  MED_CP.push('mp-ct-range', 'mp-ct-range-margins'); ENABLED.push('mp-ct-range', 'mp-ct-range-margins');
  Object.assign(FROM_DEMO, {
    'mp-ct-range': { demo: 'CT Numbers and Proton Range', cols: ['row', (r) => `${r.kVp} kV, scan ${r.scan}`, 'insert', 'rho_e', 'HU', 'SD', 'HU_fit', null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'tissue'),
        cols: ['row', (r) => r.tissue + (r.teflon === 'no' ? ' (substitutes without Teflon)' : ''), 'HU', 'rho_e', 'I_eV', 'RSP', 'RSP_curve', 'RSP_subs', null, null] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'mystery'),
        cols: ['row', 'mystery', 'HU', 'slab_cm', 'R_noslab_cm', 'R_slab_cm', null, null, 'RSP_curve', null] }] },
    /* Range Errors and Margins (split 2026-11-16): plans fill the first table */
    'mp-ct-range-margins': { demo: 'CT Numbers and Proton Range', cols: ['row', (r) => `${r.site}, ${r.curve} curve, ${r.kVp} kV`, 'dHU', 'iErr_pct', (r) => `${r.a_pct} % + ${r.b_mm} mm`, 'target_cm', 'R_cm', 'err_mm', 'over_mm', 'covered'] },
  });
  /* CT Image Reconstruction (2026-11-16): profile points fill the first table; wire readings (image rows of the wire) the second,
     head readings the third and water readings the fourth. FWHM / Δs and 1/x are typed. */
  MED_CP.push('mp-ct-reconstruction'); ENABLED.push('mp-ct-reconstruction');
  Object.assign(FROM_DEMO, {
    'mp-ct-reconstruction': { demo: 'CT Image Reconstruction', cols: ['row', 'x_cm', 'value', null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'image' && r.phantom === 'wire'), cols: ['row', 'filter', 'bin_mm', 'FWHM_mm', null] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'image' && r.phantom === 'head'), cols: ['row', 'views', 'views_rule', 'RMS_HU'] },
      { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'image' && r.phantom === 'water'), cols: ['row', 'filter', 'photons', 'dose_rel', 'ROI_mean', 'ROI_SD'] }] },
  });
  /* ==MEDICAL PHYSICS: CHARGED PARTICLES AND PROTON QA END== */
  /* Slope Fields and Euler's Method (2026-11-19, Calculus for physics, in no course yet): the mystery cup's slopes fill Table 1
     (Reading | y₀ | dy/dt), the mystery culture's slopes Table 2 (the same columns), its curve from y₀ = 5 Table 3 (Reading | t |
     accurate y), the coffee's Euler runs Table 4 (Reading | h | Euler y | accurate y | error). */
  ENABLED.push('slope-fields-cooling');
  Object.assign(FROM_DEMO, {
    'slope-fields-cooling': { demo: "Slope Fields and Euler's Method", cols: ['row', 'y0', 'slope'],
      alt: [{ table: 2, when: (rows) => rows.length > 0 && rows.every((r) => /culture/.test(r.setup || '') && +r.y0 === 5), cols: ['row', 't_end', 'y_exact'] },
      { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => /culture/.test(r.setup || '')), cols: ['row', 'y0', 'slope'] },
      { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.setup === 'cool'), cols: ['row', 'h', 'y_euler', 'y_exact', 'error'] }] },
  });
  /* ==PARITY DEMOS (2026-10-31)== Color Vision (Physics II), Galton Board (Thermodynamics), Quantum Coin Toss (Modern Physics). */
  PHYSICS_II.push('color-vision'); THERMO.push('galton-board'); MODERN.push('quantum-coin'); ENABLED.push('color-vision', 'galton-board', 'quantum-coin');
  Object.assign(FROM_DEMO, {
    /* Reading | Light | Wavelength or filter center (nm) | L | M | S | Brightness Y */
    'color-vision': { demo: 'Color Vision', cols: ['row', 'light', 'lambda_nm', 'L', 'M', 'S', 'Y'] },
    /* Reading | Rows n | Chance p | Balls N | Sample mean of k | Sample standard deviation s | s² (typed) | np(1 − p) (typed) */
    'galton-board': { demo: 'Galton Board', cols: ['row', 'n', 'p', 'N', 'mean', 'sd', null, null] },
    /* Table 1: Reading | Setup | Angle (°) | Phase φ (°) | Measured N | Heads or up | Fraction up (typed) | cos²(angle/2) (typed);
       Table 2, magnets in a row: Reading | Magnets | Atoms N | Up at the end | Down at the end | Blocked | Predicted fractions (typed) */
    'quantum-coin': { demo: 'Quantum Coin Toss', cols: ['row', 'setup', 'angle_deg', 'phi_deg', 'N', 'up', null, null],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'sg'), cols: ['row', 'setup', 'N', 'up', 'down', 'blocked', null] }] },
  });
  /* ==CALCULUS DEMOS (2026-11-19)== Vector Fields, Work and Curl: open paths fill Table 1 (Reading | Field | Path | Work W);
     a series of closed loops fills Table 2 (Reading | Field | Loop | Circulation | Summed curl inside). */
  ENABLED.push('vector-fields-work');
  Object.assign(FROM_DEMO, {
    'vector-fields-work': { demo: 'Vector Fields, Work and Curl', cols: ['row', 'field', 'path', 'W'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.closed === 'yes'), cols: ['row', 'field', 'path', 'circulation', 'curl_sum'] }] },
  });
  /* ==ALGEBRA BASED (2026-11-19)== worksheets for OpenStax high school Physics and College Physics 2e, on existing demos. Each
     demo's Export sends here while ?ws=<slug> is in its address (VD.ws). hs-energy-skate is typed by hand (Energy on a Track has no
     Export). Every copy of the first table gets a graph, except on the circuits sheet. */
  const ALGEBRA = ['hs-simple-machines', 'hs-series-parallel', 'hs-energy-skate', 'hs-projectiles', 'hs-half-life', 'hs-heat-engines'];
  ENABLED.push(...ALGEBRA);
  Object.assign(FROM_DEMO, {
    /* Reading | Machine and setting | m | μ | F_in | d_in | F_out | d_out | IMA, AMA, efficiency (typed) */
    'hs-simple-machines': { demo: 'Forces and Friction, Simple machines', cols: ['row', (r) => `${r.machine}, ${r.setting}`, 'm_kg', 'mu', 'F_in_N', 'd_in_m', 'F_out_N', 'd_out_m', null, null, null] },
    /* Reading, setup and part values | Meter | I | V; the Results table is typed */
    'hs-series-parallel': { demo: 'Circuits', cols: [(r) => [r.reading, r.setup, parts(r)].filter(Boolean).join(', '), 'meter', 'I_A', 'V_V'] },
    /* the projectile-drag columns, then t² and the drop y₀ − y (typed) */
    'hs-projectiles': { demo: 'Projectile Range', cols: ['shot', 'v0_m_per_s', 'launch_angle_deg', 'launch_height_m', 'air_resistance', 't_s', 'x_m', 'y_m', 'range_m', null, null] },
    /* Reading | Setup and N₀ | t | parents left | N/N₀, t/T½ (typed) */
    'hs-half-life': { demo: 'Radioactive Decay', cols: ['row', (r) => `${r.setup}, N₀ = ${r.N0}, t in ${r.unit}`, 't', 'parent', null, null] },
    /* Reading | Cycle and gas | Temperatures (T_h and T_c, or the rectangle's lowest and highest) | Q_in | Q_out | W_net | η or COP, Carnot limit (typed) */
    'hs-heat-engines': { demo: 'Heat Engine Cycles', cols: ['row', (r) => `${r.cycle}, ${r.gas}${r.run === 'backward' ? ', backward' : ''}`,
      (r) => (r.T_h_K !== '' && r.T_h_K != null ? `T_h ${r.T_h_K} K, T_c ${r.T_c_K} K` : `lowest ${r.T_min_K} K, highest ${r.T_max_K} K`), 'Q_in_J', 'Q_out_J', 'W_net_J', null, null] },
  });
  /* Nerve Signals and the ECG (College Physics 2e 20.7, 2026-11-19): Table 1 Reading | Fiber | d | Δx | Δt | v | v² (typed); a
     series recorded in the Heart and ECG view goes to the ECG table: Reading | Setup (typed) | rate | net QRS I, II, III, aVF |
     axis from I and aVF, axis set (typed) */
  ALGEBRA.push('nerve-signals'); ENABLED.push('nerve-signals');
  FROM_DEMO['nerve-signals'] = { demo: 'Nerve Signals and the ECG', cols: ['row', 'fiber', 'd_um', 'dx_mm', 'dt_ms', 'v_m_s', null],
    alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'ecg'), cols: ['row', null, 'rate_bpm', 'I_mV', 'II_mV', 'III_mV', 'aVF_mV', null, null] }] };
  /* Surface Tension and Capillary Rise (College Physics 2e 11.8, 2026-11-19): Reading | Tube | r | 1/r | h, three rows per Record
     reading (tubes r, 2r, 4r); Table 2 (h against cos θ) and Table 3 (θ from h) are typed from the readouts */
  ALGEBRA.push('surface-tension'); ENABLED.push('surface-tension');
  FROM_DEMO['surface-tension'] = { demo: 'Surface Tension and Capillarity', cols: ['row', 'tube', 'r_mm', 'inv_r_per_mm', 'h_mm'] };
  /* Worksheets with a live graph under each copy of the first data table. The student chooses which column goes on each axis; the
     graph shows the points, a least squares line (free intercept, equal weights), its residuals, and the slope and intercept with
     their standard errors. The student may choose a quadratic instead (y = a + bx + cx², all three coefficients free), for data
     such as position against time at constant acceleration. Anything computed from the fit (g, k, ...) is left to the student.
     A column chosen under Error bars on y (2026-10-31, PhET Curve Fitting) draws ±σ bars and makes every fit weighted (1/σ²),
     with χ², ν and P(χ² or more) shown, and the uncertainties from the error bars alone. */
  const GRAPHS = PHYSICS_I.slice();   /* which tables of these sheets graph, and which sheets graph nothing: GRAPH TABLES below */
  /* worksheets whose later data tables get a graph too (every other worksheet graphs its first table only) */
  const GRAPH_EVERY_TABLE = ['franck-hertz', 'shear-bulk', 'neutral-attraction', 'terminal-velocity', 'black-holes', 'hr-diagram', 'white-dwarf-cooling', 'ising', 'diffusion', 'critical-mass', 'normal-modes', 'ripple-tank'];
  GRAPH_EVERY_TABLE.push('black-holes-near', 'hr-diagram-cluster');
  GRAPH_EVERY_TABLE.push('hydrogen-in-stars');
  GRAPH_EVERY_TABLE.push('atwood');   /* a against x, then 1/a against the total mass */
  GRAPH_EVERY_TABLE.push('surface-tension');   /* h against 1/r, then h against cos θ */
  GRAPH_EVERY_TABLE.push('bose-einstein-condensation');   /* λ_T² against 1/T in the box, then N₀/N against T² in the trap */
  GRAPH_EVERY_TABLE.push('binary-masses');   /* the graph is of the second table: v₂ against v₁ for the spectroscopic pair */
  GRAPH_EVERY_TABLE.push('intro-aberrations');   /* the graph is of the second table: half light diameter against the star's angle (coma) */
  GRAPH_EVERY_TABLE.push('fluids');   /* the pressure table, then the density table */
  GRAPH_EVERY_TABLE.push('rotation');   /* the rolling speed against the launch spin */
  GRAPH_EVERY_TABLE.push('current-sheet', 'induction', 'em-waves', 'lenses-instruments', 'loops-solenoids', 'van-de-graaff');   /* lenses-instruments: the Depth table graphs the depth ratio against m₁m₂ */   /* em-waves: the In a plane table graphs ⟨E²⟩ against r */   /* V against x in the probe tables; R against L/W in the Resistance table */
  GRAPH_EVERY_TABLE.push('main-sequence-fitting', 'cepheid-photometry', 'galactic-habitable-zone');   /* spectroscopic against parallax distance; σ_V against the aperture; P against birth time */   /* its second table graphs the Balmer peak against log₁₀ Pe */
  GRAPH_EVERY_TABLE.push('numerical-methods');   /* Table 2 graphs RK4's energy error against periods; Table 3 the pendulum errors against N */
  GRAPH_EVERY_TABLE.push('mp-kerma-equilibrium');   /* its energy table graphs d_max against the electron range */
  GRAPH_EVERY_TABLE.push('mp-photon-interactions', 'mp-photon-interactions-beams');
  GRAPH_EVERY_TABLE.push('mp-radiobiology', 'mp-radiobiology-fractionation');
  GRAPH_EVERY_TABLE.push('mp-technetium-generator', 'mp-x-ray-filtration', 'mp-ultrasound-attenuation');
  GRAPH_EVERY_TABLE.push('mp-charged-particles', 'mp-charged-particles-bragg', 'mp-bragg-peak', 'mp-proton-qa', 'mp-shielding-rooms', 'mp-ct-range', 'mp-ct-range-margins', 'mp-ct-reconstruction');
  /* the kinds of fit a graph offers: [value saved in axes.fit, menu text]. '' and 'quad' are worked out below; the rest by WSF.fit */
  const FIT_KINDS = [['', VDI18N.t('straight line')], ['quad', VDI18N.t('quadratic') + ', y = a + bx + cx²'], ['power', VDI18N.t('power law') + ', y = A·xⁿ'],
    ['exp', VDI18N.t('exponential') + ', y = C + A·e^(−x/τ)'], ['rise', VDI18N.t('rising exponential') + ', y = C + A·(1 − e^(−x/τ))'], ['log', VDI18N.t('logarithm') + ', y = a + b·ln x'],
    ['sine', VDI18N.t('sine') + ', y = C + A·sin(2πf·x + φ)'], ['damped', VDI18N.t('damped sine') + ', y = C + A·e^(−x/τ)·sin(2πf·x + φ)'],
    ['resonance', VDI18N.t('resonance curve') + ', y = A/√((1 − (x/x₀)²)² + (x/(Q·x₀))²)'], ['gauss', VDI18N.t('Gaussian') + ', y = C + A·e^(−(x − μ)²/(2σ²))'],
    ['slit', VDI18N.t('single slit') + ', y = C + A·(sin u/u)², u = π(x − x₀)/w']];
  const PRINT_ROWS = 8;   /* rows a blank data table prints with, to fill in by hand */
  /* data tables that hold a measured curve, not a straight line (worksheet: [table indexes]): the graph joins the points in order of x
     and fits nothing, since a line through a curve means nothing; the student reads features (maxima, minima) from it */
  const CURVE_TABLES = { 'franck-hertz': [0], 'intro-retrograde': [0], 'intro-retrograde-venus': [0] };
  CURVE_TABLES['mp-radiobiology'] = [1]; CURVE_TABLES['mp-radiobiology-fractionation'] = [0];   /* the oxygen curve and EQD2 against n: curves, read rather than fitted */
  CURVE_TABLES['color-vision'] = [0];
  GRAPH_EVERY_TABLE.push('hearing'); CURVE_TABLES['hearing'] = [2];   /* place against log₁₀ f, phons against β (fits); Table 3 the audiograms, read as curves */
  CURVE_TABLES['hs-half-life'] = [0];   /* the number left against time: a decay curve, read by hand (no logs at this level) */
  CURVE_TABLES['slope-fields-cooling'] = [2];
  CURVE_TABLES['coulomb-sandbox-energy'] = [2];   /* the ring's E against z: a curve, read for where it peaks */   /* the culture's S curve, read for its steepest stretch */
  for (const [k, v] of CURVE_TABLES_LATER) CURVE_TABLES[k] = v;   /* Y and the cone signals against wavelength: the eye's sensitivity curve, read rather than fitted */
  GRAPHS.push(...PHYSICS_II, ...ACOUSTICS, ...THERMO, ...MODERN, ...ASTRO, ...INTRO_GRAPHS, ...MEDPHYS); GRAPHS.push('mp-photon-interactions', 'mp-photon-interactions-beams', 'mp-radiobiology', 'mp-radiobiology-fractionation'); /* Physics II: the same graph on every worksheet (list in the PHYSICS II block above) */
  GRAPHS.push(...MED_CP);
  GRAPHS.push('slope-fields-cooling'); GRAPH_EVERY_TABLE.push('slope-fields-cooling');   /* dy/dt against y: a line for the cup, a parabola for the culture; Euler's error against h */
  /* ==CALCULUS START== Calculus for physics worksheets (OpenStax Calculus, 2026-11-19). */
  const CALCULUS = ['integrals-error-order' /* Riemann Sums and Integrals demo, error against n and a table of force readings, 2026-11-19 */,
    'derivatives-reading-graphs' /* Functions and Their Derivatives demo: f′ and f″ from the graph of f, a dropped ball, a damped oscillation, 2026-11-19 */];
  ENABLED.push(...CALCULUS); GRAPHS.push(...CALCULUS);
  Object.assign(FROM_DEMO, {
    /* Table 1: Reading | Rule | n | Sum | Error, sum − integral | Size of the error; a series where every row is from a data table
       goes to Table 2: Reading | Rule | Intervals | Impulse J */
    'integrals-error-order': { demo: 'Riemann Sums and Integrals', cols: ['row', 'rule', 'n', 'sum', 'error', 'abs_error'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.setup === 'table'), cols: ['row', 'rule', 'n', 'sum'] }] },
    /* Table 1: Reading | Setup | x | f(x) | f′(x) | f″(x) (the cubic and the corner); the dropped ball goes to Table 2: Reading | t |
       height | velocity | acceleration; Secant to tangent rows to Table 3: Reading | h | average velocity | f′(1) | average − instantaneous;
       the damped oscillation to Table 4: Reading | t | f | f′ | f″ | f″/f */
    'derivatives-reading-graphs': { demo: 'Functions and Their Derivatives', cols: ['row', 'setup', 'x', 'f', 'd1', 'd2'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'graph' && r.setup === 'drop'), cols: ['row', 'x', 'f', 'd1', 'd2'] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'secant'), cols: ['row', 'h', 'secant', 'tangent', 'diff'] },
      { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'graph' && r.setup === 'damped'), cols: ['row', 'x', 'f', 'd1', 'd2', 'ratio'] }] },
  });
  GRAPH_EVERY_TABLE.push('derivatives-reading-graphs');   /* Table 2: the ball's velocity against t (a line of slope −g) */
  CURVE_TABLES['derivatives-reading-graphs'] = [3];   /* the damped oscillation in Table 4: a curve, read rather than fitted */
  /* ==CALCULUS END== */
  /* ==STATS tests START== Statistics for physics worksheets (OpenStax Introductory Statistics, 2026-11-19), in no course yet.
     Hypothesis Tests, errors-and-power: Tables 1 to 3 have one set of columns (Reading | α | n | True effect | Studies | Rejections |
     Fraction); a series whose true effect varies goes to Table 2, one whose n varies at a nonzero effect to Table 3, and a series
     recorded with no studies run (Reset first) to Table 4 (Reading | Setup | Test | Statistic | p value | Decision).
     One Way ANOVA, one-way-anova: Table 1 Reading | Gap | Spread s | F | p value | Gap² (typed); a series whose spread varies goes to
     Table 2 (… | 1/s², typed); a series of null runs to Table 3 (Reading | k | n | α | Studies | False alarms | Fraction); a series
     in the two variances mode to Table 4 (Reading | s₁ | s₂ | F | p value). */
  const STATS_TESTS = ['errors-and-power', 'one-way-anova'];
  ENABLED.push(...STATS_TESTS); GRAPHS.push(...STATS_TESTS); GRAPH_EVERY_TABLE.push(...STATS_TESTS);
  CURVE_TABLES['errors-and-power'] = [1, 2];   /* power against the effect and against n: curves, read rather than fitted */
  Object.assign(FROM_DEMO, {
    'errors-and-power': { demo: 'Hypothesis Tests', cols: ['row', 'alpha', 'n', 'effect', 'studies', 'rejected', 'fraction'],
      alt: [{ table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.studies === '' || r.studies == null), cols: ['row', 'setup', 'test', 'statistic', 'p_value', 'decision'] },
      { table: 1, when: (rows) => rows.length > 1 && new Set(rows.map((r) => String(r.effect))).size > 1, cols: ['row', 'alpha', 'n', 'effect', 'studies', 'rejected', 'fraction'] },
      { table: 2, when: (rows) => rows.length > 1 && new Set(rows.map((r) => String(r.n))).size > 1 && rows.every((r) => +r.effect !== 0), cols: ['row', 'alpha', 'n', 'effect', 'studies', 'rejected', 'fraction'] }] },
    'one-way-anova': { demo: 'One Way ANOVA', cols: ['row', 'gap', 'spread', 'F', 'p_value', null],
      alt: [{ table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.mode === 'two variances'), cols: ['row', 'spread', 'spread2', 'F', 'p_value'] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.studies !== '' && r.studies != null), cols: ['row', 'k', 'n', 'alpha', 'studies', 'false_alarms', 'fraction'] },
      { table: 1, when: (rows) => rows.length > 1 && new Set(rows.map((r) => String(r.spread))).size > 1, cols: ['row', 'gap', 'spread', 'F', 'p_value', null] }] },
  });
  /* ==STATS tests END== */
  /* ==STATS labsetups START== Statistics for physics worksheets on two physics demos (OpenStax Introductory Statistics 2e,
     2026-11-19). g-statistics (Measurement Uncertainty, Histogram graph): Table 1 takes the 100 timings of Part A; the Summary
     table is typed from the Analysis section. counting-statistics (Radioactive Decay, Counting view): Table 1 is
     Reading | R | Δt | μ = RΔt | n | x̄ | s | √x̄ | s²/x̄, graphed s against √x̄; the Poisson cells and the waits tables are typed. */
  const STATS_LABSETUPS = ['g-statistics', 'counting-statistics'];
  ENABLED.push(...STATS_LABSETUPS); GRAPHS.push('counting-statistics');
  Object.assign(FROM_DEMO, {
    'g-statistics': { demo: 'Measurement Uncertainty', cols: ['row', 'L_m', 'timer', 'swings', 't_s', 'T_s', 'read_to'] },
    'counting-statistics': { demo: 'Radioactive Decay (Counting)', cols: ['row', 'rate', 'dt', 'mu', 'n', 'mean', 'sd', 'sqrt_mean', 'var_ratio'] },
  });
  /* ==STATS labsetups END== */
  /* ==STATS regression START== Statistics for physics (OpenStax Introductory Statistics 2e, 2026-11-19), in no course yet. */
  /* Linear Regression and Correlation, worksheet regression-fit: each Record reading is one fit, sent to Table 1 (Reading |
     Data set | n | Slope b | SE of slope | Intercept a | SE of intercept | r | s); Tables 2 to 5 are typed from the readouts. */
  ENABLED.push('regression-fit');
  Object.assign(FROM_DEMO, {
    'regression-fit': { demo: 'Linear Regression and Correlation', cols: ['row', 'set', 'n', 'b', 'se_b', 'a', 'se_a', 'r', 's'] },
  });
  /* ==STATS regression END== */
  GRAPHS.push(...ALGEBRA.filter((w) => w !== 'hs-series-parallel'));   /* the circuits sheet compares readings in a typed table, no graph */
  /* ==STATS describe START== Statistics for physics worksheets (OpenStax Introductory Statistics 2e, 2026-11-19), group describe. */
  const STATS_DESCRIBE = ['describing-data' /* Data Explorer: two data sets summarized, then one pendulum timing changed */];
  ENABLED.push(...STATS_DESCRIBE); GRAPHS.push(...STATS_DESCRIBE); GRAPH_EVERY_TABLE.push(...STATS_DESCRIBE);
  Object.assign(FROM_DEMO, {
    /* Table 1: Reading | Data set | n | Smallest | Q1 | Median | Q3 | Largest | Mean x̄ | s | Outliers; a series of pendulum rows with
       at least one edited value goes to Table 2: Reading | Largest timing | Mean x̄ | Median | s | IQR */
    'describing-data': { demo: 'Data Explorer', cols: ['row', 'data_set', 'n', 'min', 'q1', 'median', 'q3', 'max', 'mean', 'sd', 'outliers'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.setup === 'pendulum') && rows.some((r) => r.edited === 'yes'), cols: ['row', 'max', 'mean', 'median', 'sd', 'iqr'] }] },
  });
  /* ==STATS describe END== */
  /* ==STATS sampling START== Statistics for physics worksheets on the Sampling Lab and Confidence Intervals demos (OpenStax
     Introductory Statistics 2e, 2026-11-19). */
  const STATS_SAMPLING = ['sampling-methods', 'central-limit-theorem', 'ci-coverage'];
  ENABLED.push(...STATS_SAMPLING); GRAPHS.push('central-limit-theorem', 'ci-coverage'); GRAPH_EVERY_TABLE.push('central-limit-theorem', 'ci-coverage');
  Object.assign(FROM_DEMO, {
    /* Table 1: Reading | Method | Samples | Mean of x̄'s | μ | Bias | Spread s; a series of study rows goes to Table 2:
       Reading | Design | True effect | Runs | Mean difference | s of the differences | Hours, watched | Hours, did not */
    'sampling-methods': { demo: 'Sampling Lab', cols: ['row', 'method', 'samples', 'mean_xbar', 'mu', 'bias', 'sd_xbar'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.view === 'experiment'), cols: ['row', 'design', 'effect', 'runs', 'mean_diff', 'sd_diff', 'hours_t', 'hours_c'] }] },
    /* Table 1 (means): Reading | n | 1/√n | Mean of x̄'s | s of x̄'s | σ/√n | Skew | Within ±1 SE | Within ±2 SE;
       a series of sums goes to Table 2: Reading | n | √n | Mean of the sums | s of the sums | √n σ */
    'central-limit-theorem': { demo: 'Sampling Lab', cols: ['row', 'n', 'inv_sqrt_n', 'mean', 'sd', 'se_theory', 'skew', 'within1', 'within2'],
      alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.stat === 'sum'), cols: ['row', 'n', 'sqrt_n', 'mean', 'sd', 'se_theory'] }] },
    /* Table 1: Reading | Interval | Confidence level | n | Intervals | Caught | Caught (%) | Mean width; a series of one interval
       and one level at several n goes to Table 2: Reading | n | 1/√n | Mean width */
    'ci-coverage': { demo: 'Confidence Intervals', cols: ['row', 'interval', 'cl', 'n', 'intervals', 'captured', 'captured_pct', 'mean_width'],
      alt: [{ table: 1, when: (rows) => rows.length > 2 && rows.every((r) => r.kind === rows[0].kind && +r.cl === +rows[0].cl) && new Set(rows.map((r) => r.n)).size === rows.length, cols: ['row', 'n', 'inv_sqrt_n', 'mean_width'] }] },
  });
  /* ==STATS sampling END== */
  /* ==STATS chance START== Statistics for physics worksheets (OpenStax Introductory Statistics 2e, 2026-11-19). */
  ENABLED.push('ws-probability', 'ws-chi-square'); GRAPHS.push('ws-probability', 'ws-chi-square');
  GRAPH_EVERY_TABLE.push('ws-probability');   /* relative frequency against x in Tables 1 to 3, the average profit against n in Table 5 */
  Object.assign(FROM_DEMO, {
    /* Chance Lab: a Random variable series fills Table 1 (Diamonds x | P(x) | Frequency | Relative frequency), Table 2 when dealt
       without replacement, Table 3 for the three dice (with the profit); an Events series fills Table 4, a Long run series Table 5 */
    'ws-probability': { demo: 'Chance Lab', cols: ['x', 'P_x', 'freq', 'rel_freq'],
      alt: [
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.kind === 'pdf' && r.setup === 'cardsWO'), cols: ['x', 'P_x', 'freq', 'rel_freq'] },
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.kind === 'pdf' && r.X === 'match'), cols: ['x', 'y', 'P_x', 'freq', 'rel_freq'] },
        { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => r.kind === 'events'), cols: [(r) => (r.setup === 'cardsWO' ? 'without replacement' : r.setup === 'cardsW' ? 'with replacement' : r.setup), 'trials', 'P_B', 'P_BgA', 'rf_B', 'rf_BgA'] },
        { table: 4, when: (rows) => rows.length > 0 && rows.every((r) => r.kind === 'long'), cols: ['trials', 'mean_Y', 'mu_Y'] },
      ] },
    /* Chi-Square Tests: one row per cell (Face | Observed O | Expected E | (O − E)²/E); 300 rolls go to Table 2, the decay counts to
       Table 3, a table setup to Table 4. Table 5 is typed from the Readouts. */
    'ws-chi-square': { demo: 'Chi-Square Tests', cols: ['cell', 'O', 'E', 'contrib'],
      alt: [
        { table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.setup === 'loaded' || r.setup === 'fair') && rows.reduce((s, r) => s + (+r.O || 0), 0) > 60, cols: ['cell', 'O', 'E', 'contrib'] },
        { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.setup === 'decay' || r.setup === 'dead'), cols: ['cell', 'O', 'E', 'contrib'] },
        { table: 3, when: (rows) => rows.length > 0 && rows.every((r) => ['volunteer', 'anxiety', 'dieCoin', 'living', 'counselors'].indexOf(r.setup) >= 0), cols: ['cell', 'O', 'E', 'contrib'] },
      ] },
  });
  /* ==STATS chance END== */
  /* Diffusion and Osmosis (College Physics 2e 12.7, 2026-11-19). Table 1: x_rms² (typed) against t; Table 2: the first piston
     setting that turns the flow, against c; Table 3: the red cell's volume against 1000/c (typed). Each table has its graph. */
  ENABLED.push('osmosis'); GRAPHS.push('osmosis'); GRAPH_EVERY_TABLE.push('osmosis');
  FROM_DEMO.osmosis = { demo: 'Diffusion and Osmosis', cols: ['row', 'molecule', 't_s', 'xrms_sim_um', null],
    alt: [{ table: 1, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'U tube'), cols: ['row', 'solute', 'i', 'cR_mM', 'T_C', 'piston_kPa'] },
      { table: 2, when: (rows) => rows.length > 0 && rows.every((r) => r.part === 'red cell'), cols: ['row', 'NaCl_pct', 'c_out_mOsm', 'V_um3', 'fate', null] }] };
  /* ==GRAPH TABLES START== Which tables get the graph (Steve 2026-11-29: the graphing tools only where the worksheet graphs, so the
     other sheets are not cluttered). Decided sheet by sheet from what its Analysis asks the student to graph or fit, checked
     against the key. A worksheet in GRAPHS graphs its first table only, unless GRAPH_TABLES lists the indexes of the data tables
     (from 0, in page order) that it graphs; NO_GRAPH sheets graph nothing (their questions read the demo's own graphs, or
     compare numbers in a table). GRAPH_EVERY_TABLE is kept only for a new sheet that graphs every table. */
  const NO_GRAPH = [
    'collisions', 'estimation-and-evidence', 'impulse', 'measurement-and-units', 'potential-curves', 'force-table', 'vectors',
    'gauss-law', 'rlc-transients', 'household-wiring', 'straight-wire-fields-ampere',
    'lenses-instruments-scopes', 'hcl-spectrum-light', 'particle-reactions', 'nuclear-reactions', 'pulsar-spin',
    'mp-charged-particles-bragg', 'ws-chi-square'];
  const GRAPH_TABLES = {
    /* standing-waves graphs its Beats table too and induction-at-work its data table (GPT VL-07, 2026-12-29: both sheets ask for those graphs) */
    'standing-waves': [0, 1], 'fluids': [0], 'rotation': [2], 'shear-bulk': [0, 1], 'terminal-velocity': [0, 1], 'atwood': [0, 1],
    'normal-modes': [0, 1], 'numerical-methods': [0, 1, 2], 'coulomb-sandbox-energy': [2], 'van-de-graaff': [0],
    'induction': [0], 'neutral-attraction': [0, 1], 'em-waves': [0, 1], 'loops-solenoids': [0],
    'lenses-instruments': [0, 1], 'ripple-tank': [1, 2, 3], 'current-sheet': [0, 1], 'hearing': [0, 1, 2],
    'ising': [0, 1], 'diffusion': [0], 'franck-hertz': [0, 1], 'critical-mass': [0, 1], 'bose-einstein-condensation': [0, 1],
    'black-holes': [0, 1], 'black-holes-near': [0, 1], 'hr-diagram': [0], 'hr-diagram-cluster': [0],
    'white-dwarf-cooling': [0, 1], 'hydrogen-in-stars': [0, 1], 'main-sequence-fitting': [0, 1], 'cepheid-photometry': [0, 1],
    'galactic-habitable-zone': [0, 1], 'binary-masses': [1], 'intro-aberrations': [1], 'mp-kerma-equilibrium': [0, 1],
    'mp-photon-interactions': [1], 'mp-photon-interactions-beams': [0, 1], 'mp-radiobiology': [0, 1, 2],
    'mp-radiobiology-fractionation': [0, 1], 'mp-technetium-generator': [0, 1], 'mp-x-ray-filtration': [0, 1],
    'mp-ultrasound-attenuation': [0, 1], 'mp-charged-particles': [0], 'mp-bragg-peak': [3, 5], 'mp-proton-qa': [1, 4, 5],
    'mp-shielding-rooms': [2, 3], 'mp-ct-range': [0, 1], 'mp-ct-range-margins': [0], 'mp-ct-reconstruction': [0, 1, 2, 3],
    'slope-fields-cooling': [0, 1, 2, 3], 'surface-tension': [0, 1], 'derivatives-reading-graphs': [1, 2, 3],
    'errors-and-power': [1, 2], 'one-way-anova': [0, 1], 'describing-data': [1], 'central-limit-theorem': [0, 1],
    'ci-coverage': [1], 'ws-probability': [4], 'osmosis': [0, 1, 2]};
  const graphsTable = (slug, ti) => GRAPHS.indexOf(slug) >= 0 && NO_GRAPH.indexOf(slug) < 0
    && (GRAPH_TABLES[slug] ? GRAPH_TABLES[slug].indexOf(ti) >= 0 : ti === 0 || GRAPH_EVERY_TABLE.indexOf(slug) >= 0);
  /* ==GRAPH TABLES END== */
  /* ==FORMULAS START== */
  /* Spreadsheet formulas in the data tables, and the curve fits of the graphs. Plain functions with no page access, so
     curriculum/validation/test_worksheet_formulas.cjs runs them in Node. Formulas are read by a small parser of their own (no eval):
     numbers, cell names (B2, $B$2), ranges inside functions (B1:B6), + − * / ^ and parentheses, and the functions in FN.
     A cell is named by its column letter and its row number in the same table, row 1 being the first row of data. A formula that
     uses an empty cell is empty itself, so a formula filled down past the last reading leaves those rows blank; −2^2 is −4, as in
     algebra (a spreadsheet gives 4). */
  const WSF = (() => {
    const colName = (c) => { let s = ''; for (c += 1; c > 0; c = Math.floor((c - 1) / 26)) s = String.fromCharCode(65 + (c - 1) % 26) + s; return s; };
    const colIndex = (s) => { let c = 0; for (const ch of s.toUpperCase()) c = c * 26 + ch.charCodeAt(0) - 64; return c - 1; };
    const num = (t) => { t = String(t == null ? '' : t).trim().replace(/[−–]/g, '-').replace(/,/g, ''); return t && /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? +t : NaN; };
    const isFormula = (t) => /^\s*=/.test(String(t == null ? '' : t));
    class Err { constructor(code, msg) { this.code = code; this.msg = msg; } }
    const BLANK = { blank: true };
    function tokens(src) {
      const out = [];
      for (let i = 0; i < src.length;) {
        const ch = src[i], rest = src.slice(i);
        let m;
        if (/\s/.test(ch)) { i++; continue; }
        if ((m = rest.match(/^(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i))) out.push({ t: 'num', v: +m[0], s: m[0], at: i });
        else if ((m = rest.match(/^(\$?)([A-Za-z]{1,2})(\$?)(\d+)(?![A-Za-z0-9_.(])/))) out.push({ t: 'ref', c: colIndex(m[2]), r: +m[4] - 1, ac: !!m[1], ar: !!m[3], s: m[0], at: i });
        else if ((m = rest.match(/^[A-Za-z][A-Za-z0-9.]*/))) out.push({ t: 'name', v: m[0].toUpperCase(), s: m[0], at: i });
        else {
          const op = { '×': '*', '·': '*', '÷': '/', '−': '-', '–': '-', ';': ',' }[ch] || ch;
          if ('+-*/^(),:'.indexOf(op) < 0) throw new Err('#ERROR!', `“${ch}” cannot be used in a formula.`);
          m = [ch]; out.push({ t: op, s: ch, at: i });
        }
        i += m[0].length;
      }
      return out;
    }
    function parse(src) {
      const tk = tokens(src);
      let p = 0;
      const eat = (t) => (tk[p] && tk[p].t === t ? tk[p++] : null), fail = (why) => { throw new Err('#ERROR!', why); };
      const expr = () => { let a = term(); for (let o; (o = eat('+') || eat('-'));) a = { op: o.t, a, b: term() }; return a; };
      const term = () => { let a = unary(); for (let o; (o = eat('*') || eat('/'));) a = { op: o.t, a, b: unary() }; return a; };
      const unary = () => (eat('-') ? { op: 'neg', a: unary() } : eat('+') ? unary() : power());
      const power = () => { const a = primary(); return eat('^') ? { op: '^', a, b: unary() } : a; };
      function primary() {
        const t = tk[p++];
        if (!t) fail('The formula ends too soon.');
        if (t.t === 'num') return { op: 'num', v: t.v };
        if (t.t === 'ref') {
          if (!eat(':')) return { op: 'ref', a: t };
          const u = eat('ref'); if (!u) fail('A range needs a cell after the colon, as in B1:B5.');
          return { op: 'range', a: t, b: u };
        }
        if (t.t === 'name') {
          if (!eat('(')) fail(`“${t.s}” is not a cell or a function. A function needs parentheses, as in PI() or SQRT(A1).`);
          const args = [];
          if (!eat(')')) { do args.push(expr()); while (eat(',')); if (!eat(')')) fail(`A closing parenthesis is missing after the inputs of ${t.v}.`); }
          return { op: 'fn', name: t.v, args };
        }
        if (t.t === '(') { const e = expr(); if (!eat(')')) fail('A closing parenthesis is missing.'); return e; }
        fail(`“${t.s}” is out of place.`);
      }
      if (!tk.length) fail('Nothing comes after the = sign.');
      const e = expr();
      if (p < tk.length) fail(`“${tk[p].s}” is out of place.`);
      return e;
    }
    const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
    const vari = (v, d) => { if (v.length <= d) throw new Err('#DIV/0!', `This needs at least ${d + 1} numbers.`); const m = mean(v); return v.reduce((q, x) => q + (x - m) * (x - m), 0) / (v.length - d); };
    const need = (ok, msg) => { if (!ok) throw new Err('#NUM!', msg); };
    /* ROUND as a spreadsheet does it: halves away from zero, on the decimal digits as written (1.005 → 1.01) */
    const round = (x, n) => { n = Math.trunc(n); const s = (v, k) => { const [m, e] = String(v).split('e'); return +(m + 'e' + ((+e || 0) + k)); }; return Math.sign(x) * s(Math.round(s(Math.abs(x), n)), -n); };
    /* list: takes any number of inputs, ranges included, and uses only the cells that hold numbers; with none at all it is empty */
    const FN = {
      SUM: { list: true, f: (v) => v.reduce((a, b) => a + b, 0) },
      SUMSQ: { list: true, f: (v) => v.reduce((a, b) => a + b * b, 0) },
      AVERAGE: { list: true, f: mean },
      COUNT: { list: true, f: (v) => v.length, zero: true },
      MIN: { list: true, f: (v) => Math.min(...v) },
      MAX: { list: true, f: (v) => Math.max(...v) },
      MEDIAN: { list: true, f: (v) => { const s = v.slice().sort((a, b) => a - b), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; } },
      STDEV: { list: true, f: (v) => Math.sqrt(vari(v, 1)) },
      'STDEV.S': { list: true, f: (v) => Math.sqrt(vari(v, 1)) },
      'STDEV.P': { list: true, f: (v) => Math.sqrt(vari(v, 0)) },
      VAR: { list: true, f: (v) => vari(v, 1) },
      'VAR.S': { list: true, f: (v) => vari(v, 1) },
      'VAR.P': { list: true, f: (v) => vari(v, 0) },
      SQRT: { n: [1, 1], f: (x) => { need(x >= 0, 'SQRT of a negative number.'); return Math.sqrt(x); } },
      ABS: { n: [1, 1], f: Math.abs },
      SIGN: { n: [1, 1], f: Math.sign },
      EXP: { n: [1, 1], f: Math.exp },
      LN: { n: [1, 1], f: (x) => { need(x > 0, 'LN needs a positive number.'); return Math.log(x); } },
      LOG10: { n: [1, 1], f: (x) => { need(x > 0, 'LOG10 needs a positive number.'); return Math.log10(x); } },
      LOG: { n: [1, 2], f: (x, b) => { need(x > 0, 'LOG needs a positive number.'); if (b === undefined) return Math.log10(x); need(b > 0 && b !== 1, 'The base of LOG must be positive and not 1.'); return Math.log(x) / Math.log(b); } },
      SIN: { n: [1, 1], f: Math.sin }, COS: { n: [1, 1], f: Math.cos }, TAN: { n: [1, 1], f: Math.tan },
      ASIN: { n: [1, 1], f: (x) => { need(Math.abs(x) <= 1, 'ASIN needs a number from −1 to 1.'); return Math.asin(x); } },
      ACOS: { n: [1, 1], f: (x) => { need(Math.abs(x) <= 1, 'ACOS needs a number from −1 to 1.'); return Math.acos(x); } },
      ATAN: { n: [1, 1], f: Math.atan },
      /* the spreadsheet order: ATAN2(x, y) is the angle of the point (x, y) */
      ATAN2: { n: [2, 2], f: (x, y) => { if (x === 0 && y === 0) throw new Err('#DIV/0!', 'ATAN2(0, 0) has no angle.'); return Math.atan2(y, x); } },
      RADIANS: { n: [1, 1], f: (d) => d * Math.PI / 180 },
      DEGREES: { n: [1, 1], f: (r) => r * 180 / Math.PI },
      PI: { n: [0, 0], f: () => Math.PI },
      POWER: { n: [2, 2], f: (a, b) => a ** b },
      ROUND: { n: [1, 2], f: (x, k) => round(x, k || 0) },
    };
    const refName = (a) => colName(a.c) + (a.r + 1);
    /* get(r, c): the raw text of a cell of this table (row and column from 0), or undefined outside it. Returns calc(r, c) →
       { v: a number or BLANK } or { err: Err } for the cell at (r, c), each cell worked out once */
    function sheet(get) {
      const memo = new Map(), busy = new Set();
      function look(r, c) {
        const raw = get(r, c);
        if (raw === undefined) throw new Err('#REF!', `${colName(c)}${r + 1} is outside this table.`);
        const s = String(raw == null ? '' : raw).trim();
        if (isFormula(s)) { const x = calc(r, c); if (x.err) throw x.err; return x.v; }
        if (!s) return BLANK;
        const n = num(s);
        return isFinite(n) ? n : { text: s };
      }
      const cellsOf = (n) => {
        const a = n.op === 'range' ? n.a : n.a, b = n.op === 'range' ? n.b : n.a, out = [];
        for (let r = Math.min(a.r, b.r); r <= Math.max(a.r, b.r); r++) for (let c = Math.min(a.c, b.c); c <= Math.max(a.c, b.c); c++) out.push(look(r, c));
        return out;
      };
      const ok = (v) => { if (typeof v !== 'number' || isNaN(v)) throw new Err('#NUM!', 'The result is not a number.'); if (!isFinite(v)) throw new Err('#NUM!', 'The result is too large.'); return v; };
      function val(n) {
        switch (n.op) {
          case 'num': return n.v;
          case 'ref': { const v = look(n.a.r, n.a.c); if (typeof v === 'object' && v !== BLANK) throw new Err('#VALUE!', `${refName(n.a)} holds text (“${v.text}”), not a number.`); return v; }
          case 'range': throw new Err('#VALUE!', 'A range such as B1:B5 goes inside a function, as in AVERAGE(B1:B5).');
          case 'neg': { const a = val(n.a); return a === BLANK ? BLANK : -a; }
          case 'fn': {
            const F = FN[n.name];
            if (!F) throw new Err('#NAME?', `There is no function called ${n.name}.`);
            if (F.list) {
              const v = [];
              n.args.forEach((a) => { if (a.op === 'range' || a.op === 'ref') cellsOf(a).forEach((x) => { if (typeof x === 'number') v.push(x); }); else { const x = val(a); if (x !== BLANK) v.push(x); } });
              return v.length || F.zero ? ok(F.f(v)) : BLANK;
            }
            if (n.args.length < F.n[0] || n.args.length > F.n[1]) throw new Err('#VALUE!', `${n.name} takes ${F.n[0] === F.n[1] ? F.n[0] : F.n[0] + ' or ' + F.n[1]} input${F.n[1] === 1 ? '' : 's'}.`);
            const xs = n.args.map(val);
            return xs.indexOf(BLANK) >= 0 ? BLANK : ok(F.f(...xs));
          }
          default: {
            const a = val(n.a), b = val(n.b);
            if (a === BLANK || b === BLANK) return BLANK;
            if (n.op === '/' && b === 0) throw new Err('#DIV/0!', 'This divides by zero.');
            if (n.op === '^' && a < 0 && !Number.isInteger(b)) throw new Err('#NUM!', 'A negative number to a power that is not a whole number.');
            return ok(n.op === '+' ? a + b : n.op === '-' ? a - b : n.op === '*' ? a * b : n.op === '/' ? a / b : a ** b);
          }
        }
      }
      function calc(r, c) {
        const k = r + ',' + c;
        if (memo.has(k)) return memo.get(k);
        if (busy.has(k)) throw new Err('#CIRC!', `${colName(c)}${r + 1} uses its own value, through a loop of formulas.`);
        busy.add(k);
        let x;
        try { x = { v: val(parse(String(get(r, c)).trim().slice(1))) }; } catch (e) { if (!(e instanceof Err)) throw e; x = { err: e }; }
        busy.delete(k); memo.set(k, x);
        return x;
      }
      return calc;
    }
    /* a formula copied dr rows down and dc columns across: names without $ move with it, as in a spreadsheet */
    function shift(src, dr, dc) {
      const m = String(src).match(/^(\s*=)([\s\S]*)$/); if (!m) return src;
      let tk; try { tk = tokens(m[2]); } catch (_) { return src; }
      let out = m[2];
      tk.filter((t) => t.t === 'ref').reverse().forEach((t) => {
        const c = t.ac ? t.c : t.c + dc, r = t.ar ? t.r : t.r + dr;
        const s = c < 0 || r < 0 ? '#REF!' : (t.ac ? '$' : '') + colName(c) + (t.ar ? '$' : '') + (r + 1);
        out = out.slice(0, t.at) + s + out.slice(t.at + t.s.length);
      });
      return m[1] + out;
    }
    /* what a computed cell shows: 10 significant figures, which hides rounding error (0.1 + 0.2 shows 0.3) */
    const show = (v) => (v === BLANK ? '' : String(+v.toPrecision(10)));

    /* ---------- curve fits (least squares, equal weights, every parameter free) ---------- */
    function solve(M, v) {   /* Gaussian elimination with partial pivoting; null when singular */
      const k = v.length, A = M.map((r, i) => r.concat([v[i]]));
      const scale = Math.max(...M.map((r, i) => Math.abs(r[i]))) || 1;
      for (let i = 0; i < k; i++) {
        let p = i; for (let j = i + 1; j < k; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
        if (!(Math.abs(A[p][i]) > 1e-14 * scale)) return null;
        [A[i], A[p]] = [A[p], A[i]];
        for (let j = i + 1; j < k; j++) { const f = A[j][i] / A[i][i]; for (let q = i; q <= k; q++) A[j][q] -= f * A[i][q]; }
      }
      const x = new Array(k);
      for (let i = k - 1; i >= 0; i--) { let s = A[i][k]; for (let j = i + 1; j < k; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
      return x.every(isFinite) ? x : null;
    }
    const inverse = (M) => { const k = M.length, cols = []; for (let j = 0; j < k; j++) { const e = M.map((_, i) => (i === j ? 1 : 0)), c = solve(M, e); if (!c) return null; cols.push(c); } return M.map((_, i) => cols.map((c) => c[i])); };
    /* the best amplitudes for fixed basis curves (each an array over the points), and the sum of squared residuals */
    function linear(B, ys) {
      const M = B.map((a) => B.map((b) => a.reduce((q, x, i) => q + x * b[i], 0))), v = B.map((a) => a.reduce((q, x, i) => q + x * ys[i], 0));
      const c = solve(M, v); if (!c) return null;
      let ss = 0; ys.forEach((y, i) => { let f = 0; B.forEach((b, j) => { f += c[j] * b[i]; }); ss += (y - f) * (y - f); });
      return { c, ss };
    }
    const logGrid = (lo, hi, n) => Array.from({ length: n }, (_, i) => lo * Math.pow(hi / lo, i / (n - 1)));
    /* golden section search for the minimum of g between a and b */
    function golden(g, a, b, it) {
      const r = (Math.sqrt(5) - 1) / 2;
      let c = b - r * (b - a), d = a + r * (b - a), gc = g(c), gd = g(d);
      for (let i = 0; i < (it || 80); i++) { if (gc < gd) { b = d; d = c; gd = gc; c = b - r * (b - a); gc = g(c); } else { a = c; c = d; gc = gd; d = a + r * (b - a); gd = g(d); } }
      return (a + b) / 2;
    }
    /* Levenberg–Marquardt from p0. model(x, p) → [y, [∂y/∂p...]]. Returns the parameters and the sum of squared residuals */
    function lm(model, p0, xs, ys, ws) {
      const k = p0.length, wt = ws || xs.map(() => 1);
      const sse = (p) => { let s = 0; for (let i = 0; i < xs.length; i++) { const r = ys[i] - model(xs[i], p)[0]; s += wt[i] * r * r; } return isFinite(s) ? s : Infinity; };
      let p = p0.slice(), ss = sse(p), lam = 1e-3;
      if (!isFinite(ss)) return null;
      for (let it = 0; it < 300 && ss > 0; it++) {
        const JJ = Array.from({ length: k }, () => new Array(k).fill(0)), Jr = new Array(k).fill(0);
        xs.forEach((x, i) => { const [f, g] = model(x, p), r = ys[i] - f, w = wt[i]; for (let a = 0; a < k; a++) { Jr[a] += w * g[a] * r; for (let b = 0; b < k; b++) JJ[a][b] += w * g[a] * g[b]; } });
        let better = false;
        while (lam < 1e15) {
          const A = JJ.map((row, a) => row.map((v, b) => (a === b ? v * (1 + lam) + 1e-300 : v))), dp = solve(A, Jr);
          if (dp) { const q = p.map((v, a) => v + dp[a]), s = sse(q); if (s < ss) { better = ss - s > 1e-13 * ss; p = q; ss = s; lam = Math.max(lam / 3, 1e-12); break; } }
          lam *= 4;
        }
        if (!better) break;
      }
      return { p, ss };
    }
    /* the fitted curve with standard errors from s²(JᵀJ)⁻¹, s² = SSE/(n − k); with error bars (weights w = 1/σ²) from (JᵀWJ)⁻¹
       alone, not scaled by the scatter, and χ² = Σ w r² (P. R. Bevington and D. K. Robinson, Data Reduction and Error Analysis,
       3rd ed., §8.2 and §11.5) */
    function finish(M, p, xs, ys, ws) {
      const k = p.length, n = xs.length, wt = ws || xs.map(() => 1);
      const res = xs.map((x, i) => ys[i] - M.f(x, p)[0]), ss = res.reduce((q, r) => q + r * r, 0), s2 = ws ? 1 : n > k ? ss / (n - k) : NaN;
      const ymax = Math.max(...ys.map(Math.abs)), exact = !ws && n > k && ss <= 1e-24 * n * ymax * ymax;
      const JJ = Array.from({ length: k }, () => new Array(k).fill(0));
      xs.forEach((x, i) => { const g = M.f(x, p)[1]; for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) JJ[a][b] += wt[i] * g[a] * g[b]; });
      const C = inverse(JJ);
      const se = p.map((_, a) => (C && C[a][a] >= 0 ? Math.sqrt(s2 * C[a][a]) : NaN));
      if (!C && n > k && !exact) return null;   /* the parameters are not pinned down by these points */
      if (exact) M.names.forEach((nm, a) => { if ((nm === 'C' || nm === 'a') && Math.abs(p[a]) < 1e-9 * ymax) p[a] = 0; });
      const out = { kind: M.id, p, se, res, n, exact, npar: k, at: (x) => M.f(x, p)[0] };
      if (ws) Object.assign(out, chiOf(res, ws, k));
      return out;
    }
    /* χ² = Σ (r/σ)², ν = n − k degrees of freedom, and P, the chance of a χ² at least this large if the model is right and the
       error bars are true: the upper regularized gamma function Q(ν/2, χ²/2) */
    function chiOf(res, ws, k) { const chi2 = res.reduce((q, r, i) => q + ws[i] * r * r, 0), nu = res.length - k; return { weighted: true, chi2, nu, P: nu > 0 ? chiP(chi2, nu) : NaN }; }
    function lnGamma(z) {   /* Lanczos, g = 7, nine terms */
      const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
      if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
      z -= 1; let x = c[0]; for (let i = 1; i < 9; i++) x += c[i] / (z + i); const t = z + 7.5;
      return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
    }
    function chiP(chi2, nu) {   /* Q(a, x) by its series below a + 1 and its continued fraction above (Numerical Recipes §6.2) */
      const a = nu / 2, x = chi2 / 2;
      if (!(x > 0)) return 1;
      const lead = -x + a * Math.log(x) - lnGamma(a);
      if (x < a + 1) { let ap = a, sum = 1 / a, del = sum; for (let i = 0; i < 1000; i++) { ap += 1; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; } return Math.max(0, 1 - sum * Math.exp(lead)); }
      let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
      for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-15) break; }
      return Math.min(1, Math.exp(lead) * h);
    }
    /* weighted straight line y = a + bx, weights 1/σ², solved about the weighted mean of x (Bevington §6.4) */
    function wline(xs, ys, sig) {
      const n = xs.length, ws = sig.map((s) => 1 / (s * s)); if (new Set(xs).size < 2) return null;
      const S = ws.reduce((q, w) => q + w, 0), xm = xs.reduce((q, x, i) => q + ws[i] * x, 0) / S;
      let Suu = 0, Suy = 0, Sy = 0; xs.forEach((x, i) => { const u = x - xm; Suu += ws[i] * u * u; Suy += ws[i] * u * ys[i]; Sy += ws[i] * ys[i]; });
      const b = Suy / Suu, a = Sy / S - b * xm, res = xs.map((x, i) => ys[i] - a - b * x);
      return Object.assign({ a, b, res, n, exact: false, seB: Math.sqrt(1 / Suu), seA: Math.sqrt(1 / S + xm * xm / Suu) }, chiOf(res, ws, 2));
    }
    /* weighted quadratic y = a + bx + cx², solved in u = (x − mean)/spread and carried back with its covariance */
    function wquad(xs, ys, sig) {
      const n = xs.length, ws = sig.map((s) => 1 / (s * s)); if (new Set(xs).size < 3) return null;
      const mx = xs.reduce((q, x) => q + x, 0) / n, sx = Math.sqrt(xs.reduce((q, x) => q + (x - mx) * (x - mx), 0) / n) || 1, us = xs.map((x) => (x - mx) / sx);
      const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => us.reduce((q, u, k) => q + ws[k] * Math.pow(u, i + j), 0))), v = [0, 1, 2].map((i) => us.reduce((q, u, k) => q + ws[k] * ys[k] * Math.pow(u, i), 0));
      const C = inverse(M); if (!C) return null;
      const p = C.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
      const J = [[1, -mx / sx, mx * mx / (sx * sx)], [0, 1 / sx, -2 * mx / (sx * sx)], [0, 0, 1 / (sx * sx)]];
      const [a, b, c] = J.map((row) => row[0] * p[0] + row[1] * p[1] + row[2] * p[2]);
      const se = J.map((row) => Math.sqrt([0, 1, 2].reduce((q, i) => q + [0, 1, 2].reduce((r, j) => r + row[i] * C[i][j] * row[j], 0), 0)));
      const res = xs.map((x, i) => ys[i] - (a + b * x + c * x * x));
      return Object.assign({ quad: true, a, b, c, res, n, exact: false, seA: se[0], seB: se[1], seC: se[2], at: (x) => a + b * x + c * x * x }, chiOf(res, ws, 3));
    }
    const TAU = 2 * Math.PI, wrapPi = (a) => { a = a % TAU; return a > Math.PI ? a - TAU : a <= -Math.PI ? a + TAU : a; };
    const spanOf = (xs) => Math.max(...xs) - Math.min(...xs);
    const minGap = (xs) => { const u = [...new Set(xs)].sort((a, b) => a - b), d = u.slice(1).map((x, i) => x - u[i]).sort((a, b) => a - b); return d.length ? d[d.length >> 1] : 1; };
    const few = (xs, k) => Array.from({ length: Math.min(xs.length, k) }, (_, i) => xs[Math.round(i * (xs.length - 1) / Math.max(1, Math.min(xs.length, k) - 1))]);
    /* the decay rates and angular frequencies tried as starting points */
    const rates = (xs) => { const s = spanOf(xs), g = logGrid(0.02 / s, 50 / s, 50); return g.concat(g.map((r) => -r)); };
    const omegas = (xs) => { const s = spanOf(xs), lo = Math.PI / (2 * s), hi = Math.PI / minGap(xs), st = Math.PI / (8 * s), out = []; for (let w = lo; w <= hi * 1.0001 && out.length < 3000; w += st) out.push(w); return out.length ? out : [lo]; };
    /* 1D search over one nonlinear parameter q, with the linear amplitudes solved at each q; returns the best q */
    function search1(qs, basis, ys) {
      let best = -1, bs = Infinity; const sse = (q) => { const L = linear(basis(q), ys); return L ? L.ss : Infinity; };
      const v = qs.map(sse); v.forEach((s, i) => { if (s < bs) { bs = s; best = i; } });
      if (best < 0) return null;
      const a = qs[Math.max(0, best - 1)], b = qs[Math.min(qs.length - 1, best + 1)];
      return a === b ? qs[best] : golden(sse, a, b);
    }
    const MODELS = {
      exp: { id: 'exp', k: 3, names: ['A', 'τ', 'C'], form: 'y = C + A·e^(−x/τ)',
        f: (x, [A, t, C]) => { const e = Math.exp(-x / t); return [C + A * e, [e, A * e * x / (t * t), 1]]; },
        start: (xs, ys) => { const x0 = Math.min(...xs), B = (s) => [xs.map((x) => Math.exp(-s * (x - x0))), xs.map(() => 1)], s = search1(rates(xs), B, ys); const L = s && linear(B(s), ys); return L ? [[L.c[0] * Math.exp(s * x0), 1 / s, L.c[1]]] : []; } },
      rise: { id: 'rise', k: 3, names: ['A', 'τ', 'C'], form: 'y = C + A·(1 − e^(−x/τ))',
        f: (x, [A, t, C]) => { const e = Math.exp(-x / t); return [C + A * (1 - e), [1 - e, -A * e * x / (t * t), 1]]; },
        start: (xs, ys) => MODELS.exp.start(xs, ys).map(([A, t, C]) => [-A, t, C + A]) },
      log: { id: 'log', k: 2, names: ['a', 'b'], form: 'y = a + b·ln x', positive: true,
        f: (x, [a, b]) => [a + b * Math.log(x), [1, Math.log(x)]],
        start: (xs, ys) => { const L = linear([xs.map(() => 1), xs.map(Math.log)], ys); return L ? [L.c] : []; } },
      power: { id: 'power', k: 2, names: ['A', 'n'], form: 'y = A·xⁿ', positive: true,
        f: (x, [A, n]) => { const xn = Math.pow(x, n); return [A * xn, [xn, A * xn * Math.log(x)]]; },
        start: (xs, ys) => { const B = (n) => [xs.map((x) => Math.pow(x, n))], ns = Array.from({ length: 241 }, (_, i) => -6 + i * 0.05), n = search1(ns, B, ys), L = n != null && linear(B(n), ys); return L ? [[L.c[0], n]] : []; } },
      sine: { id: 'sine', k: 4, names: ['A', 'f', 'φ', 'C'], form: 'y = C + A·sin(2πf·x + φ)',
        f: (x, [A, f, ph, C]) => { const t = TAU * f * x + ph, s = Math.sin(t), c = Math.cos(t); return [C + A * s, [s, A * c * TAU * x, A * c, 1]]; },
        start: (xs, ys) => {
          const x0 = Math.min(...xs), B = (w) => [xs.map((x) => Math.sin(w * (x - x0))), xs.map((x) => Math.cos(w * (x - x0))), xs.map(() => 1)];
          const w = search1(omegas(xs), B, ys), L = w && linear(B(w), ys); if (!L) return [];
          const [a, b, C] = L.c; return [[Math.hypot(a, b), w / TAU, Math.atan2(b, a) - w * x0, C]];
        } },
      damped: { id: 'damped', k: 5, names: ['A', 'τ', 'f', 'φ', 'C'], form: 'y = C + A·e^(−x/τ)·sin(2πf·x + φ)',
        f: (x, [A, t, f, ph, C]) => { const e = Math.exp(-x / t), th = TAU * f * x + ph, s = Math.sin(th), c = Math.cos(th); return [C + A * e * s, [e * s, A * e * s * x / (t * t), A * e * c * TAU * x, A * e * c, 1]]; },
        start: (xs, ys) => {
          const x0 = Math.min(...xs), S = spanOf(xs), B = (w, r) => { const e = xs.map((x) => Math.exp(-r * (x - x0))); return [xs.map((x, i) => e[i] * Math.sin(w * (x - x0))), xs.map((x, i) => e[i] * Math.cos(w * (x - x0))), xs.map(() => 1)]; };
          const rs = [0].concat(logGrid(0.05 / S, 20 / S, 18)), ws = omegas(xs).filter((_, i, a) => a.length < 400 || i % Math.ceil(a.length / 400) === 0);
          let best = null;
          ws.forEach((w) => rs.forEach((r) => { const L = linear(B(w, r), ys); if (L && (!best || L.ss < best.ss)) best = { w, r, ss: L.ss }; }));
          if (!best) return [];
          const r = best.r || 1e-3 / S, L = linear(B(best.w, r), ys); if (!L) return [];
          const [a, b, C] = L.c;
          return [[Math.hypot(a, b) * Math.exp(r * x0), 1 / r, best.w / TAU, Math.atan2(b, a) - best.w * x0, C]];
        } },
      resonance: { id: 'resonance', k: 3, names: ['A', 'x₀', 'Q'], form: 'y = A / √((1 − (x/x₀)²)² + (x/(Q·x₀))²)',
        f: (x, [A, x0, Q]) => { const u = x / x0, D = (1 - u * u) ** 2 + (u / Q) ** 2, g = 1 / Math.sqrt(D), dD = -0.5 * A * g / D, dDu = -4 * u * (1 - u * u) + 2 * u / (Q * Q);
          return [A * g, [g, dD * dDu * (-u / x0), dD * (-2 * u * u / (Q * Q * Q))]]; },
        start: (xs, ys) => {
          let best = null;
          const qs = logGrid(0.3, 3000, 45), cand = [...new Set(xs)].filter((x) => x > 0);
          few(cand.sort((a, b) => a - b), 150).forEach((x0) => qs.forEach((Q) => { const g = xs.map((x) => 1 / Math.sqrt((1 - (x / x0) ** 2) ** 2 + (x / (Q * x0)) ** 2)), L = linear([g], ys); if (L && (!best || L.ss < best.ss)) best = { p: [L.c[0], x0, Q], ss: L.ss }; }));
          return best ? [best.p] : [];
        } },
      gauss: { id: 'gauss', k: 4, names: ['A', 'μ', 'σ', 'C'], form: 'y = C + A·e^(−(x − μ)²/(2σ²))',
        f: (x, [A, m, s, C]) => { const z = (x - m) / s, g = Math.exp(-z * z / 2); return [C + A * g, [g, A * g * z / s, A * g * z * z / s, 1]]; },
        start: (xs, ys) => {
          let best = null;
          const S = spanOf(xs), ss = logGrid(minGap(xs) / 2, S, 30), ms = few([...new Set(xs)].sort((a, b) => a - b), 150);
          ms.forEach((m) => ss.forEach((s) => { const L = linear([xs.map((x) => Math.exp(-(((x - m) / s) ** 2) / 2)), xs.map(() => 1)], ys); if (L && (!best || L.ss < best.ss)) best = { p: [L.c[0], m, s, L.c[1]], ss: L.ss }; }));
          return best ? [best.p] : [];
        } },
      slit: { id: 'slit', k: 4, names: ['A', 'x₀', 'w', 'C'], form: 'y = C + A·(sin u / u)², u = π(x − x₀)/w',
        f: (x, [A, x0, w, C]) => {
          const u = Math.PI * (x - x0) / w, s = Math.abs(u) < 1e-4 ? 1 - u * u / 6 : Math.sin(u) / u, ds = Math.abs(u) < 1e-4 ? -u / 3 : (u * Math.cos(u) - Math.sin(u)) / (u * u);
          return [C + A * s * s, [s * s, 2 * A * s * ds * (-Math.PI / w), 2 * A * s * ds * (-u / w), 1]];
        },
        start: (xs, ys) => {
          let best = null;
          const S = spanOf(xs), ws = logGrid(minGap(xs), S, 30), ms = few([...new Set(xs)].sort((a, b) => a - b), 150);
          const sc = (u) => (Math.abs(u) < 1e-9 ? 1 : Math.sin(u) / u);
          ms.forEach((m) => ws.forEach((w) => { const L = linear([xs.map((x) => sc(Math.PI * (x - m) / w) ** 2), xs.map(() => 1)], ys); if (L && (!best || L.ss < best.ss)) best = { p: [L.c[0], m, w, L.c[1]], ss: L.ss }; }));
          return best ? [best.p] : [];
        } },
    };
    /* fit(kind, xs, ys): null when these points cannot settle it; { bad } when the x values do not suit the curve */
    function fit(kind, xs, ys, sig) {
      const M = MODELS[kind], ws = sig ? sig.map((s) => 1 / (s * s)) : null;
      if (!M) return null;
      if (M.positive && xs.some((x) => !(x > 0))) return { bad: 'positive' };
      if (new Set(xs).size < M.k) return { bad: 'few', need: M.k };
      let best = null;
      M.start(xs, ys).forEach((p0) => { if (!p0.every(isFinite)) return; let r = lm(M.f, p0, xs, ys); if (r && ws) r = lm(M.f, r.p, xs, ys, ws); if (r && (!best || r.ss < best.ss)) best = r; });
      if (!best || !best.p.every(isFinite)) return null;
      const p = best.p.slice();
      /* one way to write each answer: A > 0 and −π < φ ≤ π for the sines, σ and w and Q positive */
      if (kind === 'sine' || kind === 'damped') { const ia = 0, iph = kind === 'sine' ? 2 : 3, ifr = iph - 1;
        if (p[ifr] < 0) { p[ifr] = -p[ifr]; p[iph] = Math.PI - p[iph]; }
        if (p[ia] < 0) { p[ia] = -p[ia]; p[iph] += Math.PI; } p[iph] = wrapPi(p[iph]); }
      if (kind === 'gauss') p[2] = Math.abs(p[2]);
      if (kind === 'slit') p[2] = Math.abs(p[2]);
      if (kind === 'resonance') { p[1] = Math.abs(p[1]); p[2] = Math.abs(p[2]); }
      const out = finish(M, p, xs, ys, ws);
      if (out) { out.form = M.form; out.names = M.names; }
      return out;
    }
    return { colName, colIndex, num, isFormula, sheet, shift, show, BLANK, Err, parse, fit, MODELS, FN, wline, wquad, chiP };
  })();
  /* ==FORMULAS END== */
  /* The formula messages above, for the shared catalog (the formula block runs in Node too, so it has no VDI18N of its own); the
     line under a table shows each through VDI18N.t. Messages that name a cell or a function stay English for now.
     VDI18N.t('The formula ends too soon.')
     VDI18N.t('A range needs a cell after the colon, as in B1:B5.')
     VDI18N.t('A closing parenthesis is missing.')
     VDI18N.t('Nothing comes after the = sign.')
     VDI18N.t('SQRT of a negative number.')
     VDI18N.t('LN needs a positive number.')
     VDI18N.t('LOG10 needs a positive number.')
     VDI18N.t('LOG needs a positive number.')
     VDI18N.t('The base of LOG must be positive and not 1.')
     VDI18N.t('ASIN needs a number from −1 to 1.')
     VDI18N.t('ACOS needs a number from −1 to 1.')
     VDI18N.t('ATAN2(0, 0) has no angle.')
     VDI18N.t('The result is not a number.')
     VDI18N.t('The result is too large.')
     VDI18N.t('A range such as B1:B5 goes inside a function, as in AVERAGE(B1:B5).')
     VDI18N.t('This divides by zero.')
     VDI18N.t('A negative number to a power that is not a whole number.') */
  /* a column heading split into its name and the unit in its last parentheses: "Full period T (s)" -> ["Full period T", "s"] */
  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = { 2: '²', 3: '³' };
  const pretty = (h) => String(h || '').replace(/\^([23])/g, (m, d) => SUP[d]).replace(/_(\d)/g, (m, d) => SUB[d]);
  /* a heading such as "Pressure (Pa) or head (m)" names two quantities with different units: keep it whole, with no unit (null);
     parentheses right after a function ("ln(1 - η)", "ln sin(θ/2)") hold its argument, not a unit */
  const FN_ARG = /(^|[^A-Za-z])(ln|log|sin|cos|tan|exp|sqrt)\s*$/;
  const nameUnit = (h) => {
    const t = pretty(h), m = t.match(/^(.*?)\s*\(([^()]*)\)\s*$/), us = new Set((t.match(/\(([^()]*)\)/g) || []));
    return !m || FN_ARG.test(m[1]) ? [String(h || ''), ''] : us.size > 1 ? [t, null] : [m[1] || h, m[2]];
  };
  const ANSWER_LISTS = /^(before-the-lab|before-the-activity|analysis|questions|with-calculus)$/, ONE_BOX = /^uncertainty$/;
  /* Worksheets laid out in parts (Steve 2026-11-29: "Part 1 with a procedure and data and graph, then 2 with a procedure and table",
     not one long procedure, then all the data, then all the analysis). The Markdown stays as it is, so answer box ids, saved work,
     exports, self checks and keys are untouched: after everything is built, each bold led Procedure paragraph starts a part, and
     the data tables (with their graph and copies) and the Analysis items listed for that part move under it, keeping their numbers.
     PARTS[slug] = { tables: [part of each data table, in order], analysis: [part of Analysis 1, 2, ...] }, parts counted from 1.
     Questions, Uncertainty, With calculus and What to hand in stay at the end. Tried on intro-celestial-sphere first. */
  const PARTS = {
    'intro-celestial-sphere': { tables: [1, 2], analysis: [1, 2, 2, 2, 3, 4] },
    /* the other required Astro 2203 sheets (2026-11-29). intro-kepler is one experiment with one table: no parts. intro-telescope
       fills one table in both parts, so it sits in Part 1 */
    'intro-telescope': { tables: [1], analysis: [1, 1, 2, 2, 2, 2] },
    'intro-craters': { tables: [1, 2, 3], analysis: [1, 1, 1, 2, 2, 2, 2, 3] },
    'intro-inside-a-planet': { tables: [1, 2, 3, 4], analysis: [1, 1, 1, 2, 3, 4, 4] },
    'intro-giant-planets': { tables: [1, 2, 3, 4], analysis: [1, 1, 1, 2, 3, 3, 4] },
    'comet-tails': { tables: [1, 2, 3], analysis: [1, 1, 2, 3, 3] },
    /* intro-scale became the Week 1 required sheet on 2026-11-30 (Steve). Part 1, the tour, is notes only and takes Analysis 4 and
       5 (powers of ten, Proxima); the one table is typed in Part 2 and finished in Part 3 (Convert), so it sits in Part 2 */
    'intro-scale': { tables: [2], analysis: [3, 3, 2, 1, 1] },
  };
  /* With calculus (Steve, 2026-11-19): a closing section on some worksheets for courses that use calculus, outside the 75
     minutes. It gets answer boxes like Questions, but counts toward Your progress only once the student has started it, so a
     student whose instructor did not assign it can still read Ready to hand in. */
  const EXTRA = /^with-calculus$/;
  /* An Uncertainty section whose opening note carries the class ws-assigned (Steve, 2026-11-20: uncertainty is not required in
     intro courses) is outside the 75 minutes in the same way: counted only once the student has started it. */
  const assigned = (s) => EXTRA.test(s.id) || s.nodes.some((n) => n.classList && n.classList.contains('ws-assigned'));
  const m = location.pathname.match(/\/curriculum\/labs\/students\/([a-z0-9-]+?)(?:\.html)?$/);
  /* How this works (Steve, 2026-10-31): every worksheet shows the short video of one sample reading that its demo's How this works
     button plays for it, folded under the link to the demo; it loads only when opened, and is left out of printouts. The video is
     demos/media/how-this-works/<slug>.mp4, made by tools/howto/, except where HOWTO_VIDEO names another. The demo keeps its button. */
  const HOWTO_VIDEO = { 'describing-data': 'data-explorer' /* STATS describe */, 'apparent-weight': 'elevator', 'intro-celestial-sphere': 'celestial-sphere', 'intro-craters': 'craters',
    'intro-giant-planets': 'giant-planets', 'intro-inside-a-planet': 'inside-a-planet', 'intro-mars-ages': 'craters-mars',
    'intro-planet-temperatures': 'planet-temperatures', 'intro-resonances': 'resonances', 'intro-retrograde': 'retrograde-motion', 'intro-retrograde-venus': 'retrograde-motion', 'intro-seeing': 'intro-aberrations',
    'intro-solar-system-formation': 'solar-system-formation', 'measurement-and-units': 'units', 'mp-bragg-peak': 'bragg-peak',
    'mp-charged-particles': 'charged-particles', 'mp-charged-particles-bragg': 'charged-particles', 'mp-ct-range': 'ct-range', 'mp-ct-range-margins': 'ct-range', 'mp-ct-reconstruction': 'ct-reconstruction', 'mp-proton-calibration': 'proton-calibration',
    'mp-proton-qa': 'proton-qa', 'mp-shielding-barrier': 'shielding-barrier', 'mp-shielding-rooms': 'shielding-rooms',
    'mp-technetium-generator': 'technetium-generator', 'mp-ultrasound-attenuation': 'ultrasound-attenuation',
    'relative-motion': 'cart-launch', 'static-equilibrium': 'equilibrium',
    /* worksheets split in two on 2026-11-16 use the video of the worksheet they came from */
    'black-holes-near': 'black-holes', 'hr-diagram-cluster': 'hr-diagram', 'mp-photon-interactions-beams': 'mp-photon-interactions',
    'mp-radiobiology-fractionation': 'mp-radiobiology', 'energy-bands-periodic': 'energy-bands', 'hcl-spectrum-light': 'hcl-spectrum',
    'capacitors-spheres': 'capacitors', 'coulomb-sandbox-energy': 'coulomb-sandbox', 'faraday-mutual-induction': 'faraday',
    'lenses-instruments-scopes': 'lenses-instruments', 'magnetic-force-hall': 'magnetic-force', 'straight-wire-fields-ampere': 'straight-wire-fields',
    'springs-driven': 'springs', 'springs-series-parallel': 'springs', 'integrals-error-order': 'integrals', 'derivatives-reading-graphs': 'derivatives' };
  /* worksheets with no How this works video (tools/rules.cjs NO_VIDEO): no probe, so the console shows no missing file */
  const NO_HOWTO = new Set(['intro-stellarium-sky']);
  /* How this works videos HIDDEN for now (Steve 2026-12-30: videos paused; these show a page from before the 29-30 Dec merges and
     simpler openings). The recordings stay in demos/media/how-this-works/ and come back when a name leaves this list after a
     retake. The same list is in demos/lib/vd.js (VD.howTo) and curriculum/labs/worksheet.js; tools/rules.cjs checks they match. */
  const HOWTO_HIDDEN = new Set((
    'intro-kepler intro-resolution planet-temperatures solar-system-formation moon-phases seasons kepler-orbits ' +
    'resolution bragg-peak charged-particles string-density wave-power bose-einstein-condensation big-bang-helium ' +
    'cosmic-expansion cosmic-fate thermal-history collisions impulse center-of-mass binding-energy critical-mass ' +
    'fusion-gamow nuclear-reactions radiation-dose shielding-barrier mp-photon-interactions mp-x-ray-filtration ' +
    'periodic-table x-ray-spectra galaxy-center rotation-curves galactic-habitable-zone meissner-effect timbre ' +
    'sampling-aliasing color-vision projectile-drag hs-projectiles proton-qa ac-circuits dc-circuits ' +
    'hs-series-parallel rc-circuits rlc-transients').split(' '));
  /* QoL sweep (2026-11-08): the theme's site title ("VirtualDemos", a second h1 above the worksheet's own) becomes a plain link
     with the site's name, so the worksheet title is the page's only h1; and on a worksheet the link to its demo is a button, the
     first thing a student needs. Screen only: print.css still prints the link spelled out. */
  (function siteTitle() {
    const a = document.querySelector('.markdown-body > h1:first-child > a[href]');
    if (!a || a.closest('h1').nextElementSibling === null) return;
    const p = document.createElement('p'); p.className = 'ws-site';
    const l = document.createElement('a'); l.href = a.getAttribute('href'); l.textContent = 'Virtual Physics Demos';
    p.appendChild(l); a.closest('h1').replaceWith(p);
  })();
  if (m) (function openDemo() {
    const md = document.querySelector('.markdown-body') || document.body;
    const link = [...md.querySelectorAll('a[href*="/demos/"]')].find((a) => /virtual apparatus|open the demo/i.test(a.textContent));
    if (link) link.classList.add('ws-open-demo');
    /* opened from a course page (?course=<id>, Steve 2026-11-22): every demo link on the sheet carries the course, so the demo's
       Previous and Next step through that course rather than the demo's first course (nav.js) */
    const course = new URLSearchParams(location.search).get('course');
    if (course && /^[\w-]+$/.test(course)) md.querySelectorAll('a[href*="/demos/"]').forEach((a) => {
      const u = new URL(a.href, location.href); if (!/\/demos\/[\w-]+\.html$/.test(u.pathname) || u.searchParams.has('course')) return;
      u.searchParams.set('course', course); a.href = u.href;
    });
  })();
  if (m) (function howTo(slug) {
    const root = location.pathname.slice(0, location.pathname.indexOf('/curriculum/labs/students/'));
    const v = root + '/demos/media/how-this-works/' + (HOWTO_VIDEO[slug] || slug), md = document.querySelector('.markdown-body') || document.body;
    const link = [...md.querySelectorAll('a[href*="/demos/"]')].find((a) => /virtual apparatus|open the demo/i.test(a.textContent));
    const after = link ? link.closest('p') || link : md.querySelector('h1');
    if (!after) return;
    const d = document.createElement('details'); d.className = 'ws-howto'; d.id = 'wsHowTo';
    d.innerHTML = '<summary>How this works: a short video of one sample reading in the demo</summary>' +
      '<video controls playsinline muted preload="none"></video><p>One sample reading. The procedure below has the full steps.</p>';
    const vid = d.querySelector('video');
    d.addEventListener('toggle', () => { if (d.open) { if (!vid.getAttribute('src')) vid.src = v + '.mp4'; } else vid.pause(); });
    /* only where the video is there (a worksheet without a demo, such as the Stellarium one, has none) */
    if (NO_HOWTO.has(slug) || HOWTO_HIDDEN.has(HOWTO_VIDEO[slug] || slug)) return;
    fetch(v + '.jpg', { method: 'HEAD' }).then((r) => { if (r.ok && !document.getElementById('wsHowTo')) { vid.poster = v + '.jpg'; after.insertAdjacentElement('afterend', d); } }).catch(() => {});
    const st = document.createElement('style');
    st.textContent = 'details.ws-howto { margin: 12px 0; padding: 8px 12px; border: 1px solid var(--hd-line, #d0d7de); border-radius: 8px; }' +
      ' details.ws-howto > summary { cursor: pointer; font-weight: 700; } details.ws-howto[open] > summary { margin-bottom: 8px; }' +
      ' details.ws-howto video { display: block; width: 100%; max-width: 960px; aspect-ratio: 16 / 9; height: auto; border-radius: 6px; background: #000; }' +
      ' details.ws-howto p { margin: 6px 0 0; font-size: 0.9em; color: var(--hd-muted, #57606a); }' +
      ' @media print { details.ws-howto { display: none !important; } }';
    document.head.appendChild(st);
  })(m[1]);
  if (!m || ENABLED.indexOf(m[1]) < 0) return;
  const SLUG = m[1], KEY = 'vd-worksheet:' + SLUG, VERSION = 1;
  /* Uncertainty in the fit box (Steve 2026-11-30: no uncertainty on worksheets where it is not the point). Only these sheets,
     where uncertainty is the subject or the practice, show ± standard errors, error bars and weighted fits; every other sheet
     shows the fitted values alone. */
  const UNC_SHEETS = ['measurement-uncertainty', 'g-statistics', 'counting-statistics', 'estimation-and-evidence', 'measurement-and-units',
    'central-limit-theorem', 'ci-coverage', 'describing-data', 'errors-and-power', 'one-way-anova', 'regression-fit', 'sampling-methods',
    'ws-chi-square', 'ws-probability', 'cepheid-photometry', 'intro-parallax', 'hydrogen-atom'];
  const UNC_ON = UNC_SHEETS.includes(SLUG) || /^mp-/.test(SLUG);
  const body = document.querySelector('.markdown-body') || document.body;
  const h1 = body.querySelector('h1[id]') || body.querySelector('h1');
  const TITLE = h1 ? h1.textContent.trim() : SLUG;

  /* ---------- small helpers ---------- */
  const el = (tag, attrs, kids) => {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'on') for (const ev in attrs.on) e.addEventListener(ev, attrs.on[ev]);
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    (kids || []).forEach((c) => c != null && e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return e;
  };
  const blank = (s) => !String(s || '').replace(/[\s ]/g, '');
  const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε', eta: 'η',
    theta: 'θ', Theta: 'Θ', kappa: 'κ', lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ',
    tau: 'τ', phi: 'φ', varphi: 'φ', Phi: 'Φ', omega: 'ω', Omega: 'Ω', times: '×', cdot: '·', circ: '°', pm: '±', le: '≤', leq: '≤',
    ge: '≥', geq: '≥', approx: '≈', propto: '∝', infty: '∞', to: '→', ell: 'ℓ', sqrt: '√', degree: '°',
    langle: '⟨', rangle: '⟩', lvert: '|', rvert: '|' };
  /* Plain text for CSV column names and answer keys: TeX between \( \) or \[ \] becomes readable Unicode. */
  const plainTeX = (t) => t.replace(/\\(?:mathrm|text|rm|mathbf|operatorname)\s*\{([^{}]*)\}/g, '$1')
    .replace(/\\(?:bar|overline)\s*(?:\{([^{}]*)\}|([A-Za-z]))/g, (m, a, b) => (a || b) + '\u0304')
    .replace(/\\t?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)').replace(/\\tfrac\s*(\d)(\d)/g, '$1/$2')
    .replace(/\\([A-Za-z]+)/g, (s, w) => GREEK[w] != null ? GREEK[w] : (w === 'rm' || w === 'left' || w === 'right' ? '' : w))
    .replace(/\\[ ,;!]/g, ' ').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
  const plain = (node) => plainTeX(String(node.textContent || '').replace(/\\[()[\]]/g, ''));
  const csvCell = (v) => { const s = v == null ? '' : String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const download = (name, text, type) => {
    try {
      const u = URL.createObjectURL(new Blob([text], { type })), a = el('a', { href: u, download: name });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000);
    } catch (_) { alert(VDI18N.t('This browser would not save the file.')); }
  };
  const grow = (ta) => { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; };
  /* in another language the new text is translated first (after the first pass, i18n.js does it in a microtask), then typeset */
  const typeset = (node) => { const go = () => { try { if (window.MathJax && MathJax.typesetPromise && MathJax.startup && MathJax.startup.document) MathJax.typesetPromise([node]); } catch (_) {} }; if (!OTHER_LANG) go(); else if (window.VDI18N.done) window.VDI18N.done.then(() => setTimeout(go, 0)); else setTimeout(go, 0); };

  /* ---------- styles (the page uses the GitHub Pages Primer theme; the --hd- colors for its dark look are set on screen only, in _includes/head-custom.html, so print stays as written) ---------- */
  document.head.appendChild(el('style', { text: `
.ws-panel { border: 1px solid var(--hd-line, #d0d7de); border-radius: 8px; background: var(--hd-surface, #f6f8fa); padding: 12px 14px; margin: 18px 0 22px; }
.ws-panel h2 { margin: 0 0 8px; padding: 0; border: 0; font-size: 1.1em; }
details.about { margin: 12px 0; padding: 8px 12px; border: 1px solid var(--hd-line, #d0d7de); border-radius: 8px; }
details.about > summary { cursor: pointer; font-weight: 700; }
details.about[open] > summary { margin-bottom: 8px; }
.ws-who { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px 12px; margin-bottom: 10px; }
.ws-who label { display: flex; flex-direction: column; font-size: 0.85em; font-weight: 600; color: var(--hd-ink, #24292f); gap: 3px; }
.ws input.ws-f, .ws-panel input, .ws textarea.ws-f { font: inherit; font-size: 15px; color: var(--hd-ink, #1f2328); background: var(--hd-field, #fff); border: 1px solid var(--hd-line2, #8c959f);
  border-radius: 5px; padding: 5px 7px; box-sizing: border-box; width: 100%; }
.ws input.ws-f:focus, .ws-panel input:focus, .ws textarea.ws-f:focus { outline: 2px solid var(--hd-accent, #0969da); outline-offset: 0; border-color: var(--hd-accent, #0969da); }
.ws-btns { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
/* Progress strip (Steve, 2026-11-08): how much of the worksheet is filled in, section by section, and what is still to do */
.ws-progress { position: sticky; top: 0; z-index: 20; margin: 0 0 16px; padding: 10px 14px; border: 1px solid var(--hd-line2, #d0d7de); border-radius: 10px;
  background: color-mix(in srgb, var(--hd-bg, #fff) 94%, transparent); backdrop-filter: blur(6px); font-size: 14px; }
.ws-progress-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.ws-progress-title { font-weight: 700; }
.ws-progress-bar { flex: 1 1 180px; height: 10px; border-radius: 5px; background: var(--hd-line, #eaecef); overflow: hidden; }
.ws-progress-bar > i { display: block; height: 100%; width: 0; border-radius: 5px; background: var(--hd-accent, #0969da); transition: width 0.3s; }
@media (prefers-reduced-motion: reduce) { .ws-progress-bar > i { transition: none; } }
.ws-progress-n { color: var(--hd-muted, #57606a); white-space: nowrap; }
.ws-progress-tasks { display: flex; gap: 6px 14px; flex-wrap: wrap; margin: 8px 0 0 !important; padding: 0 !important; list-style: none; }
.ws-progress-tasks li { display: flex; align-items: center; gap: 6px; color: var(--hd-muted, #57606a); margin: 0; }
.ws-progress-tasks li a { color: inherit; text-decoration: none; }
.ws-progress-tasks li.done { color: var(--hd-ink, #1f2328); }
.ws-progress-tasks li.done a { text-decoration: line-through; text-decoration-color: var(--hd-muted, #57606a); }
.ws-progress-ring { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--hd-line2, #8c959f); box-sizing: border-box; display: inline-grid; place-items: center; font-size: 11px; line-height: 1; flex: none; }
.ws-progress-tasks li.done .ws-progress-ring { background: #1a7f37; border-color: #1a7f37; color: #fff; }
.ws-progress-tasks li.part .ws-progress-ring { border-color: var(--hd-accent, #0969da); background: conic-gradient(var(--hd-accent, #0969da) var(--p), transparent 0); }
.ws-progress .ws-handin { margin-left: auto; }
.ws-progress .ws-handin.ready { border-color: #1a7f37; color: #1a7f37; font-weight: 700; }
.ws-progress-missing { margin: 8px 0 0; padding: 8px 12px; border-left: 3px solid #bf8700; background: color-mix(in srgb, #bf8700 10%, transparent); border-radius: 6px; }
.ws-progress-missing ul { margin: 4px 0 0 !important; padding-left: 18px; }
.ws-progress-missing li { margin: 2px 0; }
.ws-tick { display: block; text-align: right; font-size: 12px; font-weight: 700; color: #1a7f37; margin: -6px 0 6px; }
.ws-check { display: block; text-align: right; font-size: 12px; margin: -4px 0 6px; color: #1a7f37; }
.ws-check.ws-check-look { color: #9a6700; }
.ws-check-cell { box-shadow: inset 3px 0 0 #1a7f37; }
.ws-check-cell.ws-check-look { box-shadow: inset 3px 0 0 #bf8700; }
.markdown-body h2 .ws-h2tag { font-size: 0.55em; font-weight: 600; vertical-align: middle; margin-left: 10px; color: var(--hd-muted, #57606a); }
.markdown-body h2 .ws-h2tag.done { color: #1a7f37; }
@media (max-width: 600px) { .ws-progress-tasks { gap: 4px 10px; font-size: 13px; } .ws-progress .ws-handin { margin-left: 0; } }
.ws-btn { font: inherit; font-size: 14px; padding: 5px 11px; border-radius: 6px; border: 1px solid var(--hd-line2, #8c959f); background: var(--hd-field, #fff); color: var(--hd-ink, #1f2328); cursor: pointer; }
.ws-btn:hover { background: var(--hd-hover, #eef1f4); } .ws-btn:focus-visible { outline: 2px solid var(--hd-accent, #0969da); outline-offset: 1px; }
.ws-btn.ws-main { background: #1f6feb; border-color: #1f6feb; color: #fff; } .ws-btn.ws-main:hover { background: #1a5fd0; }
.ws-btn.ws-quiet { border-color: var(--hd-line, #d0d7de); color: var(--hd-muted, #57606a); }
.ws-status { font-size: 0.85em; color: var(--hd-muted, #57606a); margin: 4px 0 0; } .ws-status.ws-warn { color: var(--hd-warn, #9a6700); font-weight: 600; }
.ws-note { font-size: 0.85em; color: var(--hd-muted, #57606a); margin: 6px 0 0; }
tbody.ws-pad { display: none; }
.markdown-body table.ws-table td { padding: 3px 4px; vertical-align: top; } .markdown-body table.ws-table td.ws-fixed { padding: 6px 10px; }
.markdown-body table.ws-table input.ws-f { min-width: 6.5em; border-color: var(--hd-line2, #c4ccd5); padding: 4px 6px; }
.ws-tablebox { margin: 0 0 16px; } .ws-tablebox .ws-copyhead { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 14px 0 6px; font-weight: 600; }
.ws-tablebox .ws-copyhead input { max-width: 26em; font-weight: 400; }
.ws-notes { margin: 4px 0 6px; } .ws-notes label { font-size: 0.85em; font-weight: 600; color: var(--hd-ink, #24292f); display: block; margin-bottom: 3px; }
.ws textarea.ws-f { min-height: 3.4em; resize: vertical; line-height: 1.45; display: block; margin: 6px 0 4px; overflow: hidden; }
.ws-answer-one { margin: 6px 0 14px; } .ws-answer-one label { font-size: 0.85em; font-weight: 600; color: var(--hd-ink, #24292f); }
.ws-print { display: none; }
.ws-part { margin: 26px 0 8px; padding: 2px 0 6px 16px; border-left: 4px solid var(--hd-accent, #c0782b); }
.markdown-body h2.ws-part-h { margin-top: 0; }
.markdown-body .ws-part h3.ws-part-sub { font-size: 0.82em; text-transform: uppercase; letter-spacing: 0.06em; color: var(--hd-muted, #57606a); margin: 18px 0 6px; }
.markdown-body .ws-part > h3:not(.ws-part-sub) { font-size: 1em; margin: 8px 0 4px; }
.markdown-body h2.ws-parted { height: 0; margin: 0; padding: 0; border: 0; overflow: hidden; }
@media print { .ws-part { border-left: 0; padding-left: 0; } }
.ws-plot { margin: 10px 0 4px; } .ws-plot h3 { font-size: 1em; margin: 0 0 4px; } .ws-plot svg { width: 100%; height: auto; display: block; max-width: 640px; }
.ws-axes { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 0 0 6px; } .ws-axes label { font-size: 0.9em; font-weight: 600; display: flex; align-items: center; gap: 6px; } .ws .ws-axes input[type=checkbox] { width: auto; min-width: 0; margin: 0; flex: 0 0 auto; }
.ws select.ws-sel { width: auto; max-width: 15em; padding: 4px 6px; font-weight: 400; } .ws-axes label { max-width: 100%; } .ws select.ws-sel.ws-fitsel { max-width: 100%; min-width: 0; flex: 0 1 auto; }
@media print { .ws-axes { display: none; } }
.ws-plot .ws-res { font-size: 0.95em; margin: 6px 0 2px; } .ws-plot .ws-res b { font-weight: 600; }
.ws-plot .ws-warn2 { color: var(--hd-warn, #9a6700); font-weight: 600; font-size: 0.9em; margin: 4px 0; } .ws-plot .ws-pnote { font-size: 0.85em; color: var(--hd-muted, #57606a); margin: 2px 0; }
.ws-hand { border: 1px solid var(--hd-hand-line, #54aeff); background: var(--hd-hand, #ddf4ff); border-radius: 8px; padding: 8px 12px; margin: 0 0 12px; } .ws-hand p { margin: 2px 0; }
.ws-left { border: 1px solid var(--hd-left-line, #d4a72c); background: var(--hd-left, #fff8c5); border-radius: 8px; padding: 10px 14px; margin: 18px 0; }
.ws-left h2 { margin-top: 0; border: 0; font-size: 1.05em; } .ws-left p { margin: 4px 0; white-space: pre-wrap; }
@media (max-width: 480px) { .ws-btn { font-size: 13px; padding: 5px 9px; } }
.ws-colname { display: block; font-size: 10px; font-weight: 400; line-height: 1.2; color: var(--hd-muted, #57606a); letter-spacing: 0.04em; }
@media screen { .markdown-body table.ws-table td.ws-rn { position: relative; padding-left: 1.7em; }
  .markdown-body table.ws-table td.ws-rn::before { content: attr(data-r); position: absolute; left: 4px; top: 50%; transform: translateY(-50%); font-size: 10px; color: var(--hd-muted, #57606a); font-variant-numeric: tabular-nums; } }
.ws input.ws-f.ws-calc { background: color-mix(in srgb, var(--hd-accent, #0969da) 10%, var(--hd-field, #fff)); }
.ws input.ws-f.ws-calc.ws-bad { color: var(--hd-warn, #9a6700); font-weight: 600; }
.markdown-body table.ws-table th.ws-xcol { padding: 3px 4px; } .markdown-body table.ws-table th.ws-xcol input.ws-f { min-width: 7.5em; font-weight: 600; }
.ws-bar { font-size: 0.85em; color: var(--hd-muted, #57606a); margin: 6px 0 2px; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; min-height: 2em; }
.ws-bar b { color: var(--hd-ink, #1f2328); } .ws-bar code { font-size: 1em; padding: 1px 5px; }
.ws-bar .ws-warn { color: var(--hd-warn, #9a6700); font-weight: 600; }
.ws-bar .ws-btn { font-size: 13px; padding: 2px 9px; }
details.ws-help { margin: 10px 0 2px; font-size: 0.9em; } details.ws-help > summary { cursor: pointer; font-weight: 600; }
details.ws-help p, details.ws-help ul { margin: 6px 0; } details.ws-help code { font-size: 0.95em; }
@media print { .ws-colname, .ws-bar, details.ws-help { display: none !important; } }
@media print {
  .ws-btns, .ws-btn, .ws-status, .ws-note, .ws-noprint, .ws-progress, .ws-tick, .ws-h2tag, .ws-check { display: none !important; }
  .ws-check-cell { box-shadow: none !important; }
  .ws-panel { border: 0; background: none; padding: 0; margin: 8px 0 14px; }
  .ws-panel h2 { display: none; }
  .ws-who { grid-template-columns: 1fr 1fr; gap: 10px 24px; }
  .ws-who label { flex-direction: row; align-items: baseline; gap: 6px; font-size: 0.95em; white-space: nowrap; }
  .ws-who .ws-print:empty { flex: 1; }
  .ws input.ws-f, .ws textarea.ws-f, .ws-panel input { display: none !important; }
  .ws-print { display: block; white-space: pre-wrap; min-height: 1.2em; }
  td .ws-print, .ws-who .ws-print, .ws-copyhead .ws-print { display: inline; font-weight: 400; }
  .ws-answer .ws-print { border-left: 3px solid #8c959f; padding: 2px 0 2px 8px; margin: 4px 0 8px; }
  /* nothing typed: ruled lines to write on, so a blank worksheet prints ready to fill in by hand */
  .ws-answer .ws-print:empty { border-left: 0; padding: 0; height: 6.4em; background: repeating-linear-gradient(to bottom, transparent 0, transparent 1.55em, #9a9a9a 1.55em, #9a9a9a calc(1.55em + 1px)) !important; }
  .ws-answer-one .ws-print:empty { height: 9.6em; }
  .ws-who .ws-print:empty { display: inline-block; min-width: 11em; border-bottom: 1px solid #000; }
  .markdown-body table.ws-table td { height: 1.9em; }
  /* a blank table prints at full width with rows to write in; the extra rows go once anything is typed in it */
  .markdown-body table.ws-table:not(:has(td .ws-print:not(:empty))) { width: 100%; }
  .markdown-body table.ws-table:not(:has(td .ws-print:not(:empty))) tbody.ws-pad { display: table-row-group; }
  .ws-notes .ws-print:empty { height: 3.1em; background: repeating-linear-gradient(to bottom, transparent 0, transparent 1.55em, #9a9a9a 1.55em, #9a9a9a calc(1.55em + 1px)) !important; }
  .ws-tablebox, .ws-answer, .markdown-body li:has(> .ws-answer) { break-inside: avoid; }
  .markdown-body table.ws-table { display: table; } .markdown-body > h1:first-child { display: none; }
}` }));

  /* ---------- a field that saves and prints ---------- */
  let saveTimer = 0, plotFrame = 0;
  const changed = () => { clearTimeout(saveTimer); saveTimer = setTimeout(save, 300); setStatus(VDI18N.t('Saving…')); replot(); progress(); checks(); };
  let progress = () => {}, checks = () => {};   /* set once the answer boxes exist (the progress strip and the self checks below) */
  function field(kind, label, cls) {
    const f = kind === 'area' ? el('textarea', { class: 'ws-f ' + (cls || ''), rows: 2, 'aria-label': label, spellcheck: 'true' })
      : el('input', { class: 'ws-f ' + (cls || ''), type: 'text', 'aria-label': label, autocomplete: 'off' });
    const p = el('span', { class: 'ws-print tex2jax_ignore', 'aria-hidden': 'true', translate: OTHER_LANG ? 'no' : null });
    f.addEventListener('input', () => { if (f.raw != null) f.raw = f.value; p.textContent = f.value; if (kind === 'area') grow(f); changed(); });
    f.wsSet = (v) => { f.value = v == null ? '' : String(v); p.textContent = f.value; if (kind === 'area') requestAnimationFrame(() => grow(f)); };
    f.wsPrint = p;
    return f;
  }
  const withPrint = (f) => { const s = document.createDocumentFragment(); s.appendChild(f); s.appendChild(f.wsPrint); return s; };

  /* ---------- the student panel ---------- */
  const who = {}, statusEls = [];
  const WHO = [['name', 'Name'], ['partners', 'Lab partners'], ['section', 'Section'], ['date', 'Date']];
  function setStatus(t, warn) { statusEls.forEach((s) => { s.textContent = t; s.classList.toggle('ws-warn', !!warn); }); }
  function buttons(where) {
    const fileIn = el('input', { type: 'file', accept: '.json,application/json', hidden: true, on: { change: (e) => openFile(e.target) } });
    const box = el('div', { class: 'ws-btns' }, [
      el('button', { type: 'button', class: 'ws-btn ws-main', text: 'Print or save as PDF', on: { click: () => { save(); window.print(); } } }),
      el('button', { type: 'button', class: 'ws-btn', text: 'Download data tables (CSV)', on: { click: exportCSV } }),
      el('button', { type: 'button', class: 'ws-btn', text: 'Save to a file', on: { click: exportJSON } }),
      el('button', { type: 'button', class: 'ws-btn', text: 'Open a saved file', on: { click: () => fileIn.click() } }),
      el('button', { type: 'button', class: 'ws-btn ws-quiet', text: 'Clear my answers', on: { click: clearAll } }),
      fileIn]);
    const st = el('p', { class: 'ws-status', role: where === 'top' ? 'status' : null, 'data-i18n-skip': SKIP });
    statusEls.push(st);
    return [box, st];
  }
  const panel = el('section', { class: 'ws ws-panel tex2jax_ignore', 'aria-labelledby': 'ws-panel-h' }, [el('h2', { id: 'ws-panel-h', text: 'Your worksheet' })]);
  const whoBox = el('div', { class: 'ws-who' });
  WHO.forEach(([k, label]) => { const f = field('input', label); who[k] = f; whoBox.appendChild(el('label', {}, [label, withPrint(f)])); });
  panel.appendChild(whoBox);
  buttons('top').forEach((x) => panel.appendChild(x));
  panel.appendChild(el('p', { class: 'ws-note', text: 'Type your data into the tables and your answers under each question. Everything is saved in this browser on this computer as you type. Before you move to another computer, use Save to a file, then Open a saved file there. Hand in the PDF and the CSV.' }));
  panel.appendChild(el('details', { class: 'ws-help' }, [el('summary', { text: 'Calculating in the tables, like a spreadsheet' }),
    el('p', { text: 'Start a cell with = to have it calculated. Cells are named as in a spreadsheet, by the small column letter above each heading and the row number at the left of each row: B2 is column B, row 2, of the same table. Row 1 is the first row of data; the headings have no number.' }),
    el('p', {}, ['Examples: ', el('code', { text: '=B2^2' }), ', ', el('code', { text: '=2*A3/C3' }), ', ', el('code', { text: '=AVERAGE(B1:B6)' }), ', ', el('code', { text: '=SQRT(D2)' }), ', ', el('code', { text: '=SIN(RADIANS(A2))' }), '.']),
    el('ul', {}, [
      el('li', { text: 'Operators + − * / ^ and parentheses. −2^2 is −4, as in algebra (a spreadsheet gives 4).' }),
      el('li', { text: 'Functions: SUM, AVERAGE, COUNT, MIN, MAX, MEDIAN, STDEV (also STDEV.S, STDEV.P, VAR), SUMSQ; SQRT, ABS, SIGN, POWER, EXP, LN, LOG (base 10, or LOG(x, base)), LOG10, ROUND(x, places); SIN, COS, TAN, ASIN, ACOS, ATAN, ATAN2(x, y), PI(), RADIANS, DEGREES. Angles are in radians, as in a spreadsheet.' }),
      el('li', { text: 'A range such as B1:B6 goes inside a function, which uses only the cells in it that hold numbers. A formula that uses an empty cell stays empty.' }),
      el('li', { text: 'Fill down (under the table, or Ctrl+D in the cell below) copies a formula down its column and moves its row numbers along. Put $ before a row number, as in B$1 or $B$1, to keep it fixed.' }),
      el('li', { text: 'Add a column gives a table a column of your own for a calculation; type its heading, with the unit in parentheses, as in v² (m²/s²). Your columns can go on the graph too.' }),
      UNC_ON ? el('li', { text: 'Error bars on y, under a graph, takes each point\'s uncertainty from a column you choose (add a column for it if the table has none). The fit then weights each point by 1/σ² and reports χ², its degrees of freedom and the chance P of a χ² that large.' }) : null,
      el('li', { text: 'A cell shows its result; click it to see or change the formula. The PDF, the CSV and the graph use the results; Save to a file keeps the formulas.' })])]));

  /* ---------- sections: walk the h2 headings ---------- */
  const sections = [];
  body.querySelectorAll('h2').forEach((h) => {
    const nodes = [];
    for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) nodes.push(n);
    sections.push({ id: h.id || '', h, nodes });
  });
  const firstH2 = sections.length ? sections[0].h : null;
  if (firstH2) firstH2.parentNode.insertBefore(panel, firstH2); else body.appendChild(panel);

  /* ---------- data tables ---------- */
  const tables = [];
  body.querySelectorAll('table').forEach((t, ti) => {
    if (t.closest('.ws')) return;
    const head = t.tHead && t.tHead.rows[0];
    const cols = head ? [...head.cells].map((c) => plain(c)) : [];
    const sec = sections.find((s) => s.nodes.indexOf(t) >= 0);
    const tpl = [...(t.tBodies[0] ? t.tBodies[0].rows : [])].map((r) => [...r.cells].map((c) => (blank(c.textContent) ? null : { html: c.innerHTML, text: plain(c) })));
    const ncol = Math.max(cols.length, ...tpl.map((r) => r.length), 1);
    const T = { index: ti, cols, shown: cols.map((c) => VDI18N.t(c)), ncol, tpl, heading: sec ? plain(sec.h) : 'Data', headHTML: t.tHead ? t.tHead.innerHTML : '', runs: [] };
    const box = el('div', { class: 'ws ws-tablebox' });
    t.parentNode.insertBefore(box, t.nextSibling);
    T.box = box; T.first = t;
    T.copies = el('div');
    T.bringBack = el('button', { type: 'button', class: 'ws-btn ws-quiet', text: 'Bring back the first table', hidden: true, on: { click: () => { showOriginal(T, true); changed(); } } });
    T.tools = el('div', { class: 'ws-btns' }, [T.bringBack, 
      el('button', { type: 'button', class: 'ws-btn', text: 'Add another copy of this table', on: { click: () => { const r = addRun(T); r.label.focus(); changed(); } } })]);
    box.appendChild(T.copies); box.appendChild(T.tools);
    tables.push(T);
    addRun(T, t);
  });

  /* A run is one copy of a table: the original on the page, or a copy added below it. */
  function addRun(T, existing) {
    const n = T.runs.length + 1;
    const R = { rows: [], extra: 0, xcols: [] };
    let t = existing;
    if (!t) {
      t = el('table');
      if (T.headHTML) { const th = el('thead'); th.innerHTML = T.headHTML; t.appendChild(th); }
      t.appendChild(el('tbody'));
      T.tpl.forEach((r) => { const tr = el('tr'); r.forEach((c) => { const td = el('td'); if (c) td.innerHTML = c.html; tr.appendChild(td); }); for (let i = r.length; i < T.ncol; i++) tr.appendChild(el('td')); t.tBodies[0].appendChild(tr); });
      R.label = field('input', VDI18N.t('Label for copy {n} of the {table} table', { n, table: VDI18N.t(T.heading) }));
      const rm = el('button', { type: 'button', class: 'ws-btn ws-quiet', text: VDI18N.t('Remove this copy'), on: { click: () => removeRun(T, R) } });
      R.wrap = el('div', {}, [el('div', { class: 'ws-copyhead' }, [VDI18N.t('Copy {n}:', { n }), withPrint(R.label), rm]), t]);
      T.copies.appendChild(R.wrap);
      R.wrap.dataset.copy = n;
      typeset(t.tHead || t);
    } else {
      R.label = null;
    }
    t.classList.add('ws', 'ws-table');
    R.table = t;
    if (!t.tHead) t.insertBefore(el('thead', {}, [el('tr')]), t.tBodies[0]);
    [...t.tHead.rows[0].cells].forEach((th, c) => th.insertBefore(el('span', { class: 'ws-colname tex2jax_ignore', 'aria-hidden': 'true', text: WSF.colName(c) }), th.firstChild));
    [...t.tBodies[0].rows].forEach((tr, i) => R.rows.push(wireRow(T, R, tr, T.tpl[i] || [])));
    /* printed with nothing typed, a table with no set rows gets rows to write in by hand, up to PRINT_ROWS (print only) */
    if (!T.tpl.some((r) => r.some(Boolean)) && R.rows.length < PRINT_ROWS) {
      const pad = el('tbody', { class: 'ws-pad', 'aria-hidden': 'true' });
      for (let i = R.rows.length; i < PRINT_ROWS; i++) { const tr = el('tr'); for (let c = 0; c < T.ncol; c++) tr.appendChild(el('td')); pad.appendChild(tr); }
      t.appendChild(pad);
    }
    R.notes = field('area', R.label ? VDI18N.t('Settings and notes for copy {n} of the {table} table', { n, table: VDI18N.t(T.heading) }) : `Settings and notes for the ${T.heading} table`);
    const addRow = el('button', { type: 'button', class: 'ws-btn', text: 'Add a row', on: { click: () => { const row = newRow(T, R); row.cells[0] && row.cells[0].focus(); changed(); } } });
    R.removeRow = el('button', { type: 'button', class: 'ws-btn ws-quiet', text: 'Remove the last added row', hidden: true, on: { click: () => { dropRow(R); changed(); } } });
    const addCol0 = el('button', { type: 'button', class: 'ws-btn', text: 'Add a column', on: { click: () => { const col = addCol(T, R); col.name.focus(); changed(); } } });
    R.removeCol = el('button', { type: 'button', class: 'ws-btn ws-quiet', text: 'Remove the last added column', hidden: true, on: { click: () => { dropCol(T, R); changed(); } } });
    R.bar = el('div', { class: 'ws-bar', 'data-i18n-skip': SKIP });
    const after = el('div', { class: 'ws tex2jax_ignore' }, [R.bar, el('div', { class: 'ws-btns' }, [addRow, R.removeRow, addCol0, R.removeCol]),
      el('div', { class: 'ws-notes' }, [el('label', { text: R.label ? VDI18N.t('Settings and notes for this copy') : 'Settings and notes for this table' }), withPrint(R.notes)])]);
    if (graphsTable(SLUG, T.index)) graphBox(T, R, after);
    if (existing) {
      /* the original table can go once a copy exists (when a later copy is the one to keep) */
      R.after = after;
      R.dropSelf = el('button', { type: 'button', class: 'ws-btn ws-quiet', text: 'Remove this table', hidden: true, on: { click: () => dropOriginal(T, R) } });
      after.firstChild.appendChild(R.dropSelf);
      T.box.insertBefore(after, T.copies);
    } else R.wrap.appendChild(after);
    T.runs.push(R);
    syncOriginal(T);
    replot();
    return R;
  }
  function wireRow(T, R, tr, tplRow) {
    const row = { tr, cells: [], added: false };
    for (let c = tr.cells.length; c < T.ncol; c++) tr.appendChild(el('td'));
    [...tr.cells].slice(0, T.ncol).forEach((td, c) => {
      if (tplRow[c]) { td.classList.add('ws-fixed'); row.cells.push(null); return; }
      td.textContent = '';
      row.cells.push(cell(T, R, row, td, c));
    });
    if (tr.cells[0]) { tr.cells[0].classList.add('ws-rn'); tr.cells[0].dataset.r = R.rows.length + 1; }
    R.xcols.forEach((_, k) => { const td = el('td'); tr.appendChild(td); row.cells.push(cell(T, R, row, td, T.ncol + k)); });
    return row;
  }
  /* a data cell: what the student typed is kept in f.raw; a formula (=...) shows its result except while the cell is being edited */
  function colTitle(T, R, c) { return c < T.ncol ? T.cols[c] || 'Column ' + (c + 1) : (R.xcols[c - T.ncol] && R.xcols[c - T.ncol].name.value.trim()) || 'Column ' + WSF.colName(c); }
  /* the same, as shown on the page and in the CSV: in another language the table's own headings are translated (T.cols stays English for saved files) */
  function colShown(T, R, c) { return c < T.ncol ? T.shown[c] || VDI18N.t('Column {n}', { n: c + 1 }) : (R.xcols[c - T.ncol] && R.xcols[c - T.ncol].name.value.trim()) || VDI18N.t('Column {n}', { n: WSF.colName(c) }); }
  function cell(T, R, row, td, c) {
    const f = field('input', `${colTitle(T, R, c)}, row ${R.rows.length + 1}`);
    f.size = 6; /* a small intrinsic width, so the columns share the page instead of each taking 20 characters */
    f.raw = ''; f.calc = null;
    f.wsShow = () => { const shown = f.calc ? f.calc.text : f.raw; if (document.activeElement !== f) f.value = shown; f.wsPrint.textContent = shown;
      f.classList.toggle('ws-calc', !!f.calc); f.classList.toggle('ws-bad', !!(f.calc && f.calc.err)); f.title = f.calc ? f.raw.trim() : ''; };
    f.wsSet = (v) => { f.raw = v == null ? '' : String(v); if (!WSF.isFormula(f.raw)) f.calc = null; f.value = f.raw; f.wsShow(); };
    f.addEventListener('focus', () => { if (f.calc) f.value = f.raw; R.focus = { row, c, f }; bar(T, R); });
    f.addEventListener('blur', () => { f.wsShow(); setTimeout(() => { if (R.focus && R.focus.f === f && document.activeElement !== f) { R.focus = null; bar(T, R); } }, 150); });
    f.addEventListener('keydown', (e) => moveKey(e, R, row, c));
    td.appendChild(withPrint(f));
    return f;
  }
  function rawOf(f) { return f ? (f.raw != null ? f.raw : f.value) : null; }
  function shownOf(f) { return f ? (f.calc ? f.calc.text : f.value) : ''; }
  /* work out every formula of every table (each run is its own sheet: names refer to cells of the same copy of the table) */
  function recalc() {
    tables.forEach((T) => T.runs.forEach((R) => {
      const fs = [];
      R.rows.forEach((row, i) => row.cells.forEach((f, c) => { if (f && WSF.isFormula(f.raw)) fs.push([i, c, f]); else if (f && f.calc) { f.calc = null; f.wsShow(); } }));
      if (fs.length) {
        const nc = T.ncol + R.xcols.length;
        const calc = WSF.sheet((r, c) => { const row = R.rows[r]; if (!row || c < 0 || c >= nc) return undefined; const f = row.cells[c]; return f ? f.raw : (T.tpl[r] && T.tpl[r][c] ? T.tpl[r][c].text : ''); });
        fs.forEach(([i, c, f]) => { const x = calc(i, c); f.calc = x.err ? { err: x.err, text: x.err.code, num: NaN } : { text: WSF.show(x.v), num: x.v === WSF.BLANK ? NaN : x.v }; f.wsShow(); });
      }
      if (R.focus) bar(T, R);
    }));
  }
  /* the line under a table: the name, formula and result of the cell being edited, and Fill down */
  function bar(T, R) {
    const b = R.bar; if (!b) return;
    b.innerHTML = '';
    const F = R.focus;
    if (!F) { b.appendChild(document.createTextNode(VDI18N.t('Start a cell with = to calculate, as in =B1^2 or =AVERAGE(C1:C5). Columns are named by the letters above the headings, rows by the numbers at the left.'))); return; }
    const i = R.rows.indexOf(F.row), name = WSF.colName(F.c) + (i + 1), f = F.f;
    b.appendChild(el('b', { text: name }));
    if (!WSF.isFormula(f.value)) { b.appendChild(document.createTextNode(f.value.trim() ? '' : VDI18N.t('Type a value, or = to start a formula.'))); return; }
    b.appendChild(el('code', { text: f.value.trim() }));
    if (f.calc && f.calc.err) b.appendChild(el('span', { class: 'ws-warn', text: `${f.calc.err.code} ${VDI18N.t(f.calc.err.msg)}` }));
    else if (f.calc && f.raw === f.value) b.appendChild(document.createTextNode(f.calc.text === '' ? VDI18N.t('= (empty: it uses an empty cell)') : '= ' + f.calc.text));
    const below = R.rows.slice(i + 1).filter((r) => r.cells[F.c]);
    if (below.length) b.appendChild(el('button', { type: 'button', class: 'ws-btn', text: VDI18N.t('Fill down to row {n}', { n: R.rows.length }), on: { mousedown: (e) => e.preventDefault(), click: () => fillDown(T, R, F) } }));
  }
  function fillDown(T, R, F) {
    const i = R.rows.indexOf(F.row), src = F.f.value, rows = R.rows.slice(i + 1);
    const over = rows.filter((r) => r.cells[F.c] && r.cells[F.c].raw.trim() && r.cells[F.c].raw !== WSF.shift(src, R.rows.indexOf(r) - i, 0)).length;
    if (over && !confirm(over === 1 ? VDI18N.t('Fill down replaces what is in 1 cell below. Go ahead?') : VDI18N.t('Fill down replaces what is in {n} cells below. Go ahead?', { n: over }))) return;
    F.f.raw = src;
    rows.forEach((r) => { const g = r.cells[F.c]; if (g) g.wsSet(WSF.shift(src, R.rows.indexOf(r) - i, 0)); });
    changed();
  }
  /* a column of the student's own, at the right of one copy of a table (only the last one added can be removed, so the letters
     of the others never change under a formula) */
  function addCol(T, R, name) {
    const c = T.ncol + R.xcols.length, head = R.table.tHead.rows[0];
    const nf = field('input', VDI18N.t('Heading of column {c}', { c: WSF.colName(c) }));
    nf.placeholder = VDI18N.t('Heading (unit)'); nf.size = 8;
    nf.addEventListener('input', () => axesOptions(T, R));
    const th = el('th', { class: 'ws-xcol' }, [el('span', { class: 'ws-colname tex2jax_ignore', 'aria-hidden': 'true', text: WSF.colName(c) }), withPrint(nf)]);
    for (let k = head.cells.length; k < c; k++) head.appendChild(el('th'));
    head.appendChild(th);
    const col = { name: nf, th };
    R.xcols.push(col);
    R.rows.forEach((row, i) => { const td = el('td'); for (let k = row.tr.cells.length; k < c; k++) row.tr.appendChild(el('td')); row.tr.appendChild(td); const f = cell(T, R, row, td, c); f.setAttribute('aria-label', VDI18N.t('Column {c}, row {n}', { c: WSF.colName(c), n: i + 1 })); row.cells[c] = f; });
    R.table.querySelectorAll('tbody.ws-pad tr').forEach((tr) => tr.appendChild(el('td')));
    if (name != null) nf.wsSet(name);
    R.removeCol.hidden = false;
    axesOptions(T, R);
    return col;
  }
  function dropCol(T, R, quiet) {
    const col = R.xcols[R.xcols.length - 1]; if (!col) return;
    const c = T.ncol + R.xcols.length - 1;
    if (!quiet && (col.name.value || R.rows.some((r) => r.cells[c] && r.cells[c].raw)) && !confirm(VDI18N.t('That column has entries. Remove it anyway?'))) return;
    col.th.remove();
    R.rows.forEach((r) => { const f = r.cells[c]; if (f) f.closest('td').remove(); r.cells.length = c; });
    R.table.querySelectorAll('tbody.ws-pad tr').forEach((tr) => tr.lastChild && tr.lastChild.remove());
    R.xcols.pop(); R.removeCol.hidden = !R.xcols.length;
    if (R.focus && R.focus.c === c) R.focus = null;
    if (R.axes) ['x', 'y', 'err'].forEach((k) => { if (R.axes[k] === String(c)) R.axes[k] = ''; });
    axesOptions(T, R);
  }
  function newRow(T, R) {
    const tr = el('tr'); for (let c = 0; c < T.ncol; c++) tr.appendChild(el('td'));
    R.table.tBodies[0].appendChild(tr);
    const row = wireRow(T, R, tr, []); row.added = true; R.rows.push(row); R.extra++; R.removeRow.hidden = false;
    return row;
  }
  function dropRow(R) {
    if (!R.extra) return;
    const row = R.rows[R.rows.length - 1];
    if (row.cells.some((f) => f && f.value) && !confirm(VDI18N.t('That row has entries. Remove it anyway?'))) return;
    R.rows.pop(); row.tr.remove(); R.extra--; R.removeRow.hidden = !R.extra;
  }
  function removeRun(T, R) {
    const filled = R.rows.some((r) => r.cells.some((f) => f && f.value)) || R.notes.value || R.label.value;
    if (filled && !confirm(VDI18N.t('Remove this copy of the table and everything typed in it?'))) return;
    R.wrap.remove(); T.runs.splice(T.runs.indexOf(R), 1);
    if (T.runs[0].removed && T.runs.length === 1) showOriginal(T, true);
    syncOriginal(T); changed();
  }
  function syncOriginal(T) {
    const R = T.runs[0]; if (!R || !R.dropSelf) return;
    R.dropSelf.hidden = R.removed || T.runs.length < 2;
    T.bringBack.hidden = !R.removed;
  }
  function showOriginal(T, on) {
    const R = T.runs[0]; R.removed = !on;
    R.table.hidden = !on; R.after.hidden = !on;
    syncOriginal(T);
  }
  function dropOriginal(T, R) {
    const filled = R.rows.some((r) => r.cells.some((f) => f && f.value)) || R.notes.value;
    if (filled && !confirm(VDI18N.t('Remove the first table and everything typed in it? Your copies stay.'))) return;
    R.rows.forEach((r) => r.cells.forEach((f) => f && f.wsSet(''))); R.notes.wsSet(''); R.source = null;
    while (R.extra) { R.rows.pop().tr.remove(); R.extra--; } R.removeRow.hidden = true;
    showOriginal(T, false); changed();
  }
  /* Enter moves down a row; arrow keys move between cells when the caret is at the edge of the text. */
  function moveKey(e, R, row, c) {
    const i = R.rows.indexOf(row), f = e.target;
    if ((e.ctrlKey || e.metaKey) && (e.key === 'd' || e.key === 'D')) {   /* fill down from the cell above, as in a spreadsheet */
      e.preventDefault();
      const up = R.rows[i - 1] && R.rows[i - 1].cells[c]; if (!up) return;
      f.wsSet(WSF.isFormula(up.raw) ? WSF.shift(up.raw, 1, 0) : up.raw); changed();
      if (WSF.isFormula(f.raw)) f.value = f.raw;
      return;
    }
    let to = null;
    if (e.key === 'Enter' || (e.key === 'ArrowDown' && !e.shiftKey)) to = R.rows[i + 1] && R.rows[i + 1].cells[c];
    else if (e.key === 'ArrowUp') to = R.rows[i - 1] && R.rows[i - 1].cells[c];
    else if (e.key === 'ArrowRight' && f.selectionStart === f.value.length && f.selectionEnd === f.value.length) to = row.cells.slice(c + 1).find(Boolean);
    else if (e.key === 'ArrowLeft' && f.selectionStart === 0 && f.selectionEnd === 0) to = row.cells.slice(0, c).reverse().find(Boolean);
    if (e.key === 'Enter') e.preventDefault();
    if (to) { e.preventDefault(); to.focus(); to.select(); }
  }

  /* ---------- answer boxes ---------- */
  const answers = [];
  sections.forEach((s) => {
    if (ANSWER_LISTS.test(s.id)) {
      s.nodes.filter((n) => n.tagName === 'OL').forEach((ol) => {
        const start = parseInt(ol.getAttribute('start') || '1', 10);
        [...ol.children].filter((li) => li.tagName === 'LI').forEach((li, i) => {
          const num = start + i, label = `Answer to ${plain(s.h)} ${num}`;
          const f = field('area', label);
          li.appendChild(el('div', { class: 'ws ws-answer tex2jax_ignore' }, [withPrint(f)]));
          answers.push({ key: `${s.id}-${num}`, q: plain(li).slice(0, 90), f, where: `${plain(s.h)} ${num}`, ext: (f.wsExt = /^\s*Extension\b/.test(plain(li))) });
        });
      });
    } else if (ONE_BOX.test(s.id)) {
      const f = field('area', `Your ${plain(s.h).toLowerCase()} analysis`);
      const last = s.nodes[s.nodes.length - 1] || s.h;
      const box = el('div', { class: 'ws ws-answer ws-answer-one tex2jax_ignore' }, [el('label', { text: 'Your ' + plain(s.h).toLowerCase() + ' analysis' }), withPrint(f)]);
      last.parentNode.insertBefore(box, last.nextSibling);
      answers.push({ key: s.id, q: plain(s.h), f, where: plain(s.h) });
    }
  });

  /* ---------- progress strip (Steve, 2026-11-08) ----------
     A strip under the student panel that stays in view while the page scrolls: a bar and "N of M filled in", a task list with
     one ring per section (filling as its boxes are filled, a check when all are), a tag on each section heading, a small
     "answered" mark under each filled answer box, and "Ready to hand in?", which lists what is still empty. It only counts
     whether a box has something in it; it never judges an answer. A data table counts the rows the handout printed (what the
     procedure asks for); rows a student adds are extra. Left out of printouts. */
  const prog = { tasks: [] };
  sections.forEach((s) => {
    const name = plain(s.h);   /* read now, before the heading gets its tag */
    if (ANSWER_LISTS.test(s.id)) prog.tasks.push({ s, name, extra: assigned(s), fields: () => answers.filter((a) => a.key.indexOf(s.id + '-') === 0).map((a) => a.f) });
    else if (ONE_BOX.test(s.id)) prog.tasks.push({ s, name, extra: assigned(s), fields: () => answers.filter((a) => a.key === s.id).map((a) => a.f) });
    else { const Ts = tables.filter((T) => s.nodes.indexOf(T.first) >= 0); if (Ts.length) prog.tasks.push({ s, name, tables: Ts }); }
  });
  if (prog.tasks.length) {
    const strip = el('section', { class: 'ws ws-progress tex2jax_ignore', 'aria-label': VDI18N.t('Your progress'), 'data-i18n-skip': SKIP });
    const bar = el('i'), barBox = el('span', { class: 'ws-progress-bar', role: 'progressbar', 'aria-label': VDI18N.t('Your progress'), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': 0 }, [bar]);
    const nOut = el('span', { class: 'ws-progress-n' });
    const missing = el('div', { class: 'ws-progress-missing', hidden: true });
    const handin = el('button', { type: 'button', class: 'ws-btn ws-handin', 'aria-expanded': 'false', on: { click: () => { missing.hidden = !missing.hidden; handin.setAttribute('aria-expanded', String(!missing.hidden)); } } });
    const list = el('ul', { class: 'ws-progress-tasks' });
    strip.appendChild(el('div', { class: 'ws-progress-head' }, [el('span', { class: 'ws-progress-title', text: VDI18N.t('Your progress') }), barBox, nOut, handin]));
    strip.appendChild(list); strip.appendChild(missing);
    panel.insertAdjacentElement('afterend', strip);
    const filled = (f) => !!f && !blank(f.value);
    progress = () => {
      let total = 0, done = 0; const miss = [];
      list.textContent = '';
      prog.tasks.forEach((t) => {
        const name = VDI18N.t(t.name);
        let m = 0, d = 0, label = '', part = 0;
        if (t.tables) {
          t.tables.forEach((T) => {
            /* a row with nothing to fill in (a reference table of published values, Room Acoustics) is not work to do (GPT VS-02) */
            const need = T.tpl.filter((r) => r.length < T.ncol || r.some((c) => !c)).length, runs = T.runs.filter((R) => !R.removed);
            /* a row counts once at least half the cells the student fills in it have something, not at its first entry, so one
               number a row is not "ready" (GPT VE7-VE9 E08, 2026-12-29), while a column some rows leave empty by design (nerve
               signals: the last column is for Part 4 only) still lets a row count; rows begun but short are listed. The student's
               added columns are not counted. */
            const whole = (row) => { const fs = row.cells.slice(0, T.ncol).filter(Boolean); return fs.filter(filled).length * 2 >= fs.length; };
            const got = runs.reduce((n, R) => n + R.rows.filter((row) => row.cells.some(filled) && whole(row)).length, 0);
            part += runs.reduce((n, R) => n + R.rows.filter((row) => row.cells.some(filled) && !whole(row)).length, 0);
            m += need; d += Math.min(got, need);
          });
          label = d < m ? VDI18N.t('{d} of {m} rows', { d, m }) : '';
          if (d < m) miss.push(part ? VDI18N.t('{name}: {n} more rows to fill in ({p} begun with empty cells)', { name, n: m - d, p: part }) : VDI18N.t('{name}: {n} more rows to fill in', { name, n: m - d }));
        } else {
          /* an item marked Extension (a long sheet's extension, done when assigned) counts only once it is answered (E08) */
          const all = t.fields(), fs = all.filter((f) => !f.wsExt || filled(f));
          m = fs.length; d = fs.filter(filled).length;
          if (t.extra && !d) { const tag0 = t.s.h.querySelector('.ws-h2tag'); if (tag0) tag0.textContent = ''; return; }
          label = m > 1 && d < m ? VDI18N.t('{d} of {m}', { d, m }) : '';
          if (d < m) miss.push(m === 1 ? VDI18N.t('{name}: not answered yet', { name }) : VDI18N.t('{name}: {n} of {m} unanswered', { name, n: m - d, m }));
          all.forEach((f) => {
            const box = f.closest('.ws-answer'); if (!box) return;
            let tick = box.nextElementSibling && box.nextElementSibling.classList.contains('ws-tick') ? box.nextElementSibling : null;
            if (filled(f) && !tick) box.insertAdjacentElement('afterend', el('span', { class: 'ws-tick', 'aria-hidden': 'true', text: VDI18N.t('✓ answered') }));
            else if (!filled(f) && tick) tick.remove();
          });
        }
        total += m; done += d;
        let tag = t.s.h.querySelector('.ws-h2tag');
        if (!tag) { tag = el('span', { class: 'ws-h2tag', 'data-i18n-skip': SKIP }); t.s.h.appendChild(tag); }
        tag.textContent = !m ? '' : d === m ? VDI18N.t('✓ complete') : label;
        tag.classList.toggle('done', m > 0 && d === m);
        const li = el('li', { class: m && d === m ? 'done' : d ? 'part' : '' }, [el('span', { class: 'ws-progress-ring', 'aria-hidden': 'true', text: m && d === m ? '✓' : '' }),
          el('a', { href: '#' + t.s.id, text: name }), label ? el('span', { class: 'ws-progress-n', text: label }) : null]);
        li.style.setProperty('--p', m ? Math.round(100 * d / m) + '%' : '0%');
        list.appendChild(li);
      });
      const pct = total ? Math.round(100 * done / total) : 0, ready = total > 0 && done === total;
      bar.style.width = pct + '%'; barBox.setAttribute('aria-valuenow', pct);
      nOut.textContent = VDI18N.t('{done} of {total} filled in · {pct} %', { done, total, pct });
      /* GPT VS-01 (2026-12-29): the count checks boxes, not graphs, files or every run, so the finished line says what it checked */
      handin.textContent = ready ? VDI18N.t('✓ Every box filled in') : VDI18N.t('Ready to hand in?');
      handin.classList.toggle('ready', ready);
      missing.textContent = '';
      if (miss.length) { missing.appendChild(el('strong', { text: VDI18N.t('Still to do before you hand in:') })); missing.appendChild(el('ul', {}, miss.map((x) => el('li', { text: x })))); }
      else { missing.appendChild(el('strong', { text: VDI18N.t('Everything is filled in.') })); missing.appendChild(document.createTextNode(' ' + VDI18N.t('Before you hand in, check What to hand in for the graphs, runs and files it asks for. Use Print or save as PDF, and say in your answers which data are simulated.'))); }
    };
  }

  /* ---------- self checks against the student's own data (Steve, 2026-11-08) ----------
     curriculum/labs/checks.js lists, for some worksheets, the arithmetic items whose number follows from the student's own
     table (a ratio of two readings, a difference, a slope) and the cells worked out from other cells of their row. The check
     redoes that arithmetic on what the student recorded and says only whether the number in their answer agrees with it, within
     a few percent or the rounding they used. It never shows the value, it knows nothing about the answer keys, and it leaves
     written answers alone. A student whose table has a wrong reading gets "agrees" for arithmetic done right on it: the check is
     about the step, not the reading. Left out of printouts. */
  const CHECKS = (window.VD_WS_CHECKS || {})[SLUG] || null;
  if (CHECKS) {
    const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
    const sup = (t) => t.split('').map((c) => SUP[c] || c).join('');
    /* the numbers in an answer, as students write them: 3600; 1,215,500,000; 2.90 × 10⁶; 3e8; −4.2; 10.9 %. Each comes with half a
       unit of its last digit, so "19" agrees with 19.3 and "0.9" with 0.94 */
    const TOKEN = /[-−–]?\d[\d,]*(?:\.\d+)?(?:\s*[×x*]\s*10\s*(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|\^\s*\(?-?\d+\)?)|(?<=\b10)\s*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|e-?\d+)?(?:\s*(?:thousand|million|billion|trillion|mil millones|millones|millón|mil|billones)\b)?/gi;
    const WORDS = { thousand: 1e3, mil: 1e3, million: 1e6, millón: 1e6, millones: 1e6, billion: 1e9, 'mil millones': 1e9, trillion: 1e12, billones: 1e12 };
    const numbersIn = (text) => {
      const out = [], src = String(text || ''); let m; TOKEN.lastIndex = 0;
      while ((m = TOKEN.exec(src))) {
        let tok = m[0].replace(/,+$/, ''); if (!tok || (m.index && /[\w.]/.test(src[m.index - 1]))) continue;
        let mult = 1; tok = tok.replace(/\s*(thousand|million|billion|trillion|mil millones|millones|millón|mil|billones)$/i, (q, w) => { mult = WORDS[w.toLowerCase()]; return ''; });
        let t = tok.replace(/[−–]/g, '-').replace(/(\d),(?=\d{3}(\D|$))/g, '$1');
        t = t.replace(/(\d(?:\.\d+)?)\s*[×x*]\s*10\s*([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/, (q, a, e) => a + 'e' + sup(e)).replace(/(\d(?:\.\d+)?)\s*[×x*]\s*10\s*\^\s*\(?(-?\d+)\)?/, '$1e$2').replace(/^10\s*([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)$/, (q, e) => '1e' + sup(e)).trim();
        if (!/^-?\d+(?:\.\d+)?(?:e-?\d+)?$/.test(t)) continue;
        const v = parseFloat(t) * mult; if (!isFinite(v)) continue;
        const frac = /\.(\d+)(?:e|$)/.exec(t), exp = /e(-?\d+)/.exec(t);
        out.push({ v, round: 0.5 * Math.pow(10, -(frac ? frac[1].length : 0)) * (exp ? Math.pow(10, +exp[1]) : 1) * mult });
      }
      return out;
    };
    const near = (n, want, tol) => Math.abs(n.v - want) <= Math.max(Math.abs(want) * (tol == null ? 3 : tol) / 100, n.round || 0) + 1e-12;
    const norm = (t) => String(t == null ? '' : t).toLowerCase().replace(/\$\$/g, '').replace(/[’]/g, "'").replace(/\s+/g, ' ').trim();
    const colOf = (T, name) => { const n = norm(name); let i = T.cols.findIndex((c) => norm(c) === n); if (i < 0) i = T.cols.findIndex((c) => norm(c).indexOf(n) >= 0); return i; };
    const mkRow = (T, R, row, i) => {
      const col = (name) => (typeof name === 'number' ? name - 1 : colOf(T, name));
      const cell = (name) => { const c = col(name); return c >= 0 ? row.cells[c] || null : null; };
      /* a printed cell (an object's name, a period ratio) has no field: its text comes from the table the handout printed */
      const s = (name) => { const c = col(name); if (c < 0) return ''; const f = row.cells[c]; return f ? shownOf(f) : (T.tpl[i] && T.tpl[i][c] ? T.tpl[i][c].text : ''); };
      return { cell, s, n: (name) => WSF.num(s(name)) };
    };
    const matches = (r, where) => Object.keys(where).every((k) => { const w = where[k]; if (typeof w === 'function') return !!w(r.n(k), r.s(k)); if (typeof w === 'number') return near({ v: r.n(k), round: 0 }, w, 0.3); return norm(r.s(k)).indexOf(norm(w)) >= 0; });
    const D = {
      /* every filled row of table ti (1 based), or of its copy ri (0 based) */
      rows: (ti, ri) => { const T = tables[ti - 1]; if (!T) return []; const runs = ri == null ? T.runs.filter((R) => !R.removed) : [T.runs[ri]].filter(Boolean); const out = [];
        runs.forEach((R) => R.rows.forEach((row, i) => { if (row.cells.some((f) => f && !blank(shownOf(f)))) out.push(mkRow(T, R, row, i)); })); return out; },
      row: (ti, where, ri) => D.rows(ti, ri).find((r) => matches(r, where)) || null,
      n: (ti, where, col, ri) => { const r = D.row(ti, where, ri); return r ? r.n(col) : NaN; },
      fit: (ti, ri) => { const T = tables[ti - 1]; const R = T && T.runs[ri || 0]; return R && R.lastFit && !R.lastFit.quad ? R.lastFit : null; },
      slope: (ti, ri) => { const f = D.fit(ti, ri); return f ? f.b : NaN; },
      intercept: (ti, ri) => { const f = D.fit(ti, ri); return f ? f.a : NaN; },
      ans: (key) => { const a = answers.find((x) => x.key === key); return a ? numbersIn(a.f.value).map((x) => x.v) : []; },
    };
    /* the note sits right under the answer box, after its "answered" mark */
    const note = (box, make) => { let after = box; if (after.nextElementSibling && after.nextElementSibling.classList.contains('ws-tick')) after = after.nextElementSibling;
      let n = after.nextElementSibling; if (n && !n.classList.contains('ws-check')) n = null;
      if (!n && make) { n = el('span', { class: 'ws-check', 'aria-live': 'polite' }); after.insertAdjacentElement('afterend', n); } return n; };
    checks = () => {
      Object.keys(CHECKS.items || {}).forEach((key) => {
        const a = answers.find((x) => x.key === key); if (!a) return;
        const box = a.f.closest('.ws-answer'); const def = CHECKS.items[key];
        const have = numbersIn(a.f.value);
        let want = null;
        try { want = def.expect(D); } catch (_) { want = null; }
        const any = want && typeof want === 'object' && !Array.isArray(want) && want.any; if (any) want = want.any;
        want = (Array.isArray(want) ? want : [want]).filter((x) => typeof x === 'number' && isFinite(x));
        if (!have.length || !want.length) { const n = note(box, false); if (n) n.remove(); return; }
        const n = note(box, true);
        /* Every one of several numbers (the two ends of an interval) must be its own number in the answer, written finely enough
           to tell them apart: one rounded "2" no longer stands for both 1.9947 and 2.0217 (GPT VE7-VE9 E09, 2026-12-29). Some but
           not all found says so, without saying which. */
        let ok, got = 0;
        if (any) ok = want.some((w) => have.some((h) => near(h, w, def.tol)));
        else {
          const gap = (w) => Math.min(Infinity, ...want.filter((x) => x !== w).map((x) => Math.abs(x - w)));
          const can = want.map((w) => have.map((h, k) => (near(h, w, def.tol) && (want.length < 2 || (h.round || 0) < gap(w) / 2) ? k : -1)).filter((k) => k >= 0));
          const used = new Set(), match = (i) => { if (i === want.length) return 0; let best = match(i + 1); for (const k of can[i]) if (!used.has(k)) { used.add(k); best = Math.max(best, 1 + match(i + 1)); used.delete(k); } return best; };
          got = want.length > 8 ? can.filter((c) => c.length).length : match(0);
          ok = got === want.length;
        }
        n.textContent = ok ? VDI18N.t('✓ Agrees with your data') : got ? VDI18N.t('Check this one: {k} of the {n} numbers this step needs agree with your table', { k: got, n: want.length })
          : VDI18N.t('Check this one: no number here matches what your table gives for this step');
        n.title = ok ? VDI18N.t('The same arithmetic on your own table gives this number too.') : VDI18N.t('Redo this step from your table. Nothing is shown: the check only says whether the number follows from your data.');
        n.className = 'ws-check' + (ok ? '' : ' ws-check-look');
      });
      (CHECKS.cells || []).forEach((def) => D.rows(def.table).forEach((r) => {
        const f = r.cell(def.col); if (!f) return;
        const shown = shownOf(f); let want = NaN;
        try { want = def.from(r); } catch (_) { want = NaN; }
        const n = WSF.num(shown), ok = isFinite(want) && !blank(shown) && !isNaN(n) ? near({ v: n, round: 0 }, want, def.tol == null ? 2 : def.tol) : null;
        f.classList.toggle('ws-check-cell', ok != null); f.classList.toggle('ws-check-look', ok === false);
        if (ok === false) f.title = VDI18N.t('Check this cell: it does not follow from the other cells of its row.'); else if (ok && !f.calc) f.title = '';
      }));
    };
  }

  /* Export buttons again at the end of the worksheet. */
  const lastSec = sections[sections.length - 1];
  const endBox = el('section', { class: 'ws ws-panel ws-noprint tex2jax_ignore', 'aria-label': 'Save and export' }, [el('h2', { text: 'Save and export' })]);
  buttons('end').forEach((x) => endBox.appendChild(x));
  if (lastSec) { const ln = lastSec.nodes[lastSec.nodes.length - 1] || lastSec.h; ln.parentNode.insertBefore(endBox, ln.nextSibling); } else body.appendChild(endBox);
  const leftBox = el('section', { class: 'ws ws-left tex2jax_ignore', hidden: true, 'data-i18n-skip': SKIP });
  endBox.parentNode.insertBefore(leftBox, endBox);

  /* ---------- state ---------- */
  function collect() {
    const S = { worksheet: SLUG, title: TITLE, version: VERSION, saved: new Date().toISOString(), student: {}, tables: [], answers: {}, unplaced: leftovers, received };
    WHO.forEach(([k]) => { S.student[k] = who[k].value; });
    tables.forEach((T) => S.tables.push({ columns: T.cols, runs: T.runs.map((R) => ({ label: R.label ? R.label.value : null, notes: R.notes.value, source: R.source || null,
      removed: R.removed || undefined, axes: R.axes, added: R.xcols.length ? R.xcols.map((x) => x.name.value) : undefined, rows: R.rows.map((r, i) => r.cells.map((f, c) => (f ? rawOf(f) : (T.tpl[i] && T.tpl[i][c] ? T.tpl[i][c].text : null)))) })) }));
    /* a fixed cell (text printed in the handout's table, like a photon energy) is saved as that text, so a save file or key carries it */
    answers.forEach((a) => { if (a.f.value) S.answers[a.key] = { q: a.q, text: a.f.value }; });
    return S;
  }
  let leftovers = [], storageOK = true, received = null;
  /* save() returns whether the record is really in the browser's storage. A write that fails (storage blocked, or full) leaves a
     warning that stays until a save works, and the callers that would lose something on a failed save (taking readings from the
     demo, opening a file) check it first (GPT VE7-VE9 E01, 2026-12-29). */
  function save() {
    clearTimeout(saveTimer); saveTimer = 0;
    const conflicts = syncIn();   /* another tab's newer save is merged in first, never written over (E03) */
    const S = collect();
    S.rev = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); S.parent = (base && base.rev) || null;
    const txt = JSON.stringify(S);
    try { localStorage.setItem(KEY, txt); storageOK = true; lastRaw = txt; base = S; remember(S); }
    catch (_) { storageOK = false; }
    const t = new Date(S.saved).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    if (storageOK && !conflicts) setStatus(VDI18N.t('Saved in this browser at {t}.', { t }));
    else if (storageOK) setStatus(VDI18N.t('Saved at {t}. This worksheet is open in another tab too, and both changed the same box: the version in this tab was kept.', { t }), true);
    else setStatus(VDI18N.t('Not saved: this browser is blocking storage (a private window?) or it is full. Use Save to a file before you leave.'), true);
    return storageOK;
  }
  /* Two tabs of one worksheet share its record (GPT VE7-VE9 E03, 2026-12-29). Each tab remembers the record as it last wrote or
     read it (base, lastRaw). When the stored record is not that one, another tab saved: a three way merge keeps every box the
     other tab changed and every box this tab changed since; a box both changed keeps this tab's text, and the status says so.
     It runs before every save and on the storage event, so the tabs also show each other's changes as they are typed. */
  /* Each save carries rev (its own id) and parent (the rev it was made from). Two saves made at once in two windows have the same
     parent, and each window may not yet see the other's write: the merge then starts from that shared parent, found among the
     last few records this window wrote or read, so neither window's new boxes read as deleted. */
  let base = null, lastRaw = null, syncAhead = false;
  const hist = new Map(), remember = (S) => { if (S && S.rev) { hist.set(S.rev, S); if (hist.size > 12) hist.delete(hist.keys().next().value); } };
  const BLANK = () => ({ student: {}, tables: [], answers: {} });
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function merge3(b, m, t, n) {
    if (same(m, t)) return m;
    if (same(m, b)) return t;
    if (same(t, b)) return m;
    const arr = Array.isArray(m) && Array.isArray(t), obj = m && t && typeof m === 'object' && typeof t === 'object' && !Array.isArray(m) && !Array.isArray(t);
    if (!arr && !obj) { n.c++; return m; }
    const bb = b && typeof b === 'object' ? b : (arr ? [] : {}), out = arr ? [] : {};
    const keys = arr ? [...Array(Math.max(m.length, t.length)).keys()] : [...new Set(Object.keys(m).concat(Object.keys(t)))];
    keys.forEach((k) => { const v = merge3(bb[k], m[k], t[k], n); if (v !== undefined) out[k] = v; else if (arr) out[k] = t[k] !== undefined ? t[k] : m[k] !== undefined ? m[k] : null; });
    return out;
  }
  const bare = (S) => { if (!S) return S; const c = Object.assign({}, S); delete c.saved; delete c.rev; delete c.parent; return c; };
  /* returns how many boxes both tabs changed (0 when nothing was merged) */
  function syncIn(raw) {
    syncAhead = false;
    if (raw === undefined) { try { raw = localStorage.getItem(KEY); } catch (_) { return 0; } }
    if (raw === lastRaw) return 0;
    let theirs = null;
    if (raw == null) { if (lastRaw == null) return 0; theirs = BLANK(); }   /* cleared in another tab */
    else { try { theirs = JSON.parse(raw); } catch (_) { return 0; } }
    if (!theirs || typeof theirs !== 'object') return 0;
    const mine = bare(collect()), n = { c: 0 };
    const from = (theirs.parent && hist.get(theirs.parent)) || base;
    const merged = merge3(bare(from), mine, bare(theirs), n);
    syncAhead = !same(merged, bare(theirs));   /* this window holds boxes the stored record lacks: save them */
    lastRaw = raw; base = theirs; remember(theirs);
    if (!same(merged, mine)) replaceState(merged);
    return n.c;
  }
  /* put a whole record on the page, as Open a saved file does: everything not in it is emptied (E02). The box being typed in
     keeps its caret. */
  function replaceState(S) {
    const a = document.activeElement, sel = a && a.classList && a.classList.contains('ws-f') && 'selectionStart' in a ? [a.value, a.selectionStart, a.selectionEnd] : null;
    reset(); blankAll(); apply(S);
    if (sel && a.value === sel[0]) try { a.setSelectionRange(sel[1], sel[2]); } catch (_) {}
    replot(); progress(); checks();
    try { checkHand(); } catch (_) {}   /* before the readings box exists (a save during start up) there is nothing to redraw */
  }
  function blankAll() {
    tables.forEach((T) => T.runs.forEach((R) => { R.source = null; setAxes(R, null); if (R.label) R.label.wsSet(''); R.rows.forEach((r) => r.cells.forEach((f) => f && f.wsSet(''))); R.notes.wsSet(''); }));
    answers.forEach((b) => b.f.wsSet(''));
    WHO.forEach(([k]) => who[k].wsSet(''));
  }
  function apply(S) {
    if (!S || typeof S !== 'object') return;
    WHO.forEach(([k]) => who[k].wsSet((S.student || {})[k] || ''));
    received = S.received || null;
    leftovers = [];
    const warn = [], tableLeft = [];
    /* A worksheet that lost a table or a column since the save (Steve 2026-11-30: the Uncertainty tables and columns went): a saved
       table goes to the page table with the same columns when the one in its place differs, and its cells go by column name when
       the columns changed but most names still match; a cell whose column is gone is kept with the unplaced answers. */
    const key = (c) => (c || []).join('|'), usedT = new Set();
    const pick = (st, ti) => {
      if (tables[ti] && key(tables[ti].cols) === key(st.columns)) return tables[ti];
      const same = tables.find((T, k) => !usedT.has(k) && k !== ti && key(T.cols) === key(st.columns));
      return same || tables[ti];
    };
    (S.tables || []).forEach((st, ti) => {
      const T = pick(st, ti);
      if (!T) { (st.runs || []).forEach((r, ri) => leftTable(`Table ${ti + 1}, copy ${ri + 1}`, st.columns, r)); return; }
      usedT.add(tables.indexOf(T));
      const sc = st.columns || [];
      let map = null;
      if (key(sc) !== key(T.cols)) {
        const m = sc.map((n) => T.cols.indexOf(n)), hits = m.filter((i) => i >= 0).length;
        if (hits >= Math.max(2, Math.min(sc.length, T.cols.length) - 2)) map = (c) => (c < sc.length ? m[c] : T.cols.length + c - sc.length);
        else warn.push(T.heading);
      }
      const lost = [];
      (st.runs || []).forEach((sr, ri) => {
        const R = T.runs[ri] || addRun(T);
        if (R.label) R.label.wsSet(sr.label || '');
        R.source = sr.source || null;
        if (ri === 0 && R.dropSelf) showOriginal(T, !sr.removed);
        const added = Array.isArray(sr.added) ? sr.added : [];
        while (R.xcols.length > added.length) dropCol(T, R, true);
        added.forEach((nm, k) => { if (R.xcols[k]) R.xcols[k].name.wsSet(nm || ''); else addCol(T, R, nm || ''); });
        axesOptions(T, R);
        setAxes(R, sr.axes);
        R.notes.wsSet(sr.notes || '');
        (sr.rows || []).forEach((cells, i) => {
          const row = R.rows[i] || newRow(T, R);
          (cells || []).forEach((v, c0) => {
            if (v == null || v === '') return;
            const c = map ? map(c0) : c0;
            if (c < 0) { lost.push(`${sc[c0]}, row ${i + 1}${T.runs.length > 1 ? ', copy ' + (ri + 1) : ''}: ${v}`); return; }
            if (row.cells[c]) row.cells[c].wsSet(v); else if (!(T.tpl[i] && T.tpl[i][c])) warn.push(T.heading);   /* a fixed cell's saved text is not a lost value */
          });
        });
      });
      if (lost.length) tableLeft.push({ q: `${T.heading}: ${VDI18N.t('columns no longer on the worksheet')}`, text: lost.join('\n') });
    });
    /* Answers: same place and same question first, then the same question moved, then the same place. */
    const saved = Object.entries(S.answers || {}).map(([key, a]) => ({ key, q: (a && a.q) || '', text: (a && a.text) || '' })).filter((a) => a.text);
    const free = new Set(answers);
    const place = (test) => saved.filter((a) => !a.done).forEach((a) => {
      const box = answers.find((b) => free.has(b) && test(a, b));
      if (box) { box.f.wsSet(a.text); free.delete(box); a.done = true; }
    });
    answers.forEach((b) => b.f.wsSet(''));
    place((a, b) => a.key === b.key && a.q === b.q);
    place((a, b) => a.q && a.q === b.q);
    place((a, b) => a.key === b.key);
    leftovers = (S.unplaced || []).concat(tableLeft, leftovers, saved.filter((a) => !a.done).map((a) => ({ q: a.q, text: a.text })));
    showLeftovers(warn);
  }
  function leftTable(name, cols, r) {
    const lines = (r.rows || []).filter((row) => row.some((v) => v)).map((row) => row.map((v) => v || '').join(' | '));
    if (lines.length || r.notes) leftovers.push({ q: `${name} (${(cols || []).join(' | ')})`, text: lines.concat(r.notes ? ['Notes: ' + r.notes] : []).join('\n') });
  }
  function showLeftovers(warn) {
    leftBox.innerHTML = '';
    const uniq = [...new Set(warn || [])];
    if (!leftovers.length && !uniq.length) { leftBox.hidden = true; return; }
    leftBox.hidden = false;
    leftBox.appendChild(el('h2', { text: VDI18N.t('This worksheet changed since you saved') }));
    if (uniq.length) leftBox.appendChild(el('p', { text: VDI18N.t('The columns of the {tables} table changed. Your entries were put back by position: check that each is in the right column.', { tables: uniq.map((h) => VDI18N.t(h)).join(VDI18N.t(' and ')) }) }));
    if (leftovers.length) {
      leftBox.appendChild(el('p', { text: VDI18N.t('These answers no longer match a question on the page. They are kept here (and in your save file and PDF) so nothing is lost; copy them where they belong.') }));
      leftovers.forEach((a) => leftBox.appendChild(el('p', { translate: OTHER_LANG ? 'no' : null }, [el('strong', { text: a.q + ': ' }), a.text])));   /* the student's own words, and the question as saved */
      leftBox.appendChild(el('div', { class: 'ws-btns' }, [el('button', { type: 'button', class: 'ws-btn ws-quiet', text: VDI18N.t('Dismiss these'), on: { click: () => { if (confirm(VDI18N.t('Delete these unplaced answers?'))) { leftovers = []; showLeftovers(); save(); } } } })]));
    }
  }

  /* ---------- export ---------- */
  const stamp = () => { const d = new Date(), p = (x) => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
  const fileBase = () => { const n = (who.name.value || '').trim().replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, ''); return SLUG + (n ? '-' + n : ''); };
  function exportCSV() {
    recalc(); save();
    const L = [`# ${TITLE}: worksheet data tables`];
    WHO.forEach(([k, label]) => L.push(['# ' + label, who[k].value].map(csvCell).join(',')));
    L.push(`# exported,${new Date().toISOString()}`);
    tables.forEach((T, ti) => T.runs.forEach((R, ri) => {
      if (R.removed) return;
      L.push('');
      const name = `${T.heading}${tables.length > 1 ? ' table ' + (ti + 1) : ''}, copy ${ri + 1}${R.label && R.label.value ? ': ' + R.label.value : ''}`;
      L.push('# ' + name.replace(/[\r\n]+/g, ' '));
      if (R.notes.value) L.push(['# notes', R.notes.value].map(csvCell).join(','));
      L.push(Array.from({ length: T.ncol + R.xcols.length }, (_, c) => csvCell(colShown(T, R, c))).join(','));
      R.rows.forEach((r, i) => {
        const vals = r.cells.map((f, c) => (f ? shownOf(f) : (T.tpl[i] && T.tpl[i][c] ? T.tpl[i][c].text : '')));
        if (r.cells.some((f) => f && shownOf(f))) L.push(vals.map(csvCell).join(','));
      });
    }));
    download(fileBase() + '-data.csv', L.join('\r\n') + '\r\n', 'text/csv');
  }
  function exportJSON() { /* GPT VS-03 (2026-12-29): the file holds the tables, not readings still waiting from the demo, so a student moving to
       another computer is told before the file is made */
    const nWait = (() => { try { return handBox.hidden ? 0 : handBox.querySelectorAll('.ws-btns').length; } catch (_) { return 0; } })();
    if (nWait && !confirm(nWait > 1 ? VDI18N.t('{n} sets of readings from the demo are waiting at the top of this worksheet and are not in your tables yet, so this file will not hold them. Press Cancel and put them in your tables first, or OK to save without them.', { n: nWait })
      : VDI18N.t('A set of readings from the demo is waiting at the top of this worksheet and is not in your tables yet, so this file will not hold it. Press Cancel and put it in your table first, or OK to save without it.'))) return;
    save(); download(fileBase() + '-' + stamp() + '.json', JSON.stringify(collect(), null, 1), 'application/json'); setStatus(VDI18N.t('Save file downloaded. Open it with Open a saved file on any computer.')); }
  function openFile(input) {
    const file = input.files && input.files[0]; input.value = '';
    if (!file) return;
    file.text().then((txt) => {
      let S; try { S = JSON.parse(txt); } catch (_) { alert(VDI18N.t('That file is not a worksheet save file.')); return; }
      if (!S || !S.worksheet) { alert(VDI18N.t('That file is not a worksheet save file.')); return; }
      /* GPT VS-05 (2026-12-29): a file with the worksheet's name but none of a save's parts (tables, answers, name box) would only
         empty the page, so it is refused and the work on the page stays */
      const part = (k) => S[k] && typeof S[k] === 'object';
      if (!part('tables') && !part('answers') && !part('student')) { alert(VDI18N.t('That file has the worksheet\'s name but no tables, answers or name in it, so it was not opened. Your work on this page is unchanged.')); return; }
      if (S.worksheet !== SLUG && !confirm(VDI18N.t('That file is for a different worksheet ("{title}"). Open it here anyway?', { title: S.title || S.worksheet }))) return;
      if (!confirm(VDI18N.t('Replace what is on this page with the saved file?'))) return;
      replaceState(S);
      if (save()) setStatus(VDI18N.t('Opened {file}.', { file: file.name }));
      else setStatus(VDI18N.t('Opened {file}, but not saved: this browser is blocking storage or it is full. Keep that file, and use Save to a file before you leave.', { file: file.name }), true);
    }, () => alert(VDI18N.t('The file could not be read.')));
  }
  function reset() {
    tables.forEach((T) => { T.runs.slice(1).forEach((R) => R.wrap.remove()); T.runs.length = 1; const R = T.runs[0]; while (R.extra) { R.rows.pop().tr.remove(); R.extra--; } R.removeRow.hidden = true; while (R.xcols.length) dropCol(T, R, true); showOriginal(T, true); });
    leftovers = [];
  }
  /* Clear my answers also clears readings from the demo that are waiting to be put in the table, so a shared computer offers the
     next person nothing of the last one's (GPT VE7-VE9 E04, 2026-12-29; the coordinator's pick); the confirmation says so when
     there are any. */
  function clearAll() {
    let waitingN = 0;
    try { const h = JSON.parse(localStorage.getItem('vd-handoff:' + SLUG) || 'null'); waitingN = (h && h.sent && h.sent !== received ? 1 : 0) + (JSON.parse(localStorage.getItem('vd-handoff-waiting:' + SLUG) || '[]') || []).length; } catch (_) {}
    const ask = waitingN ? VDI18N.t('Clear your name, data and answers from this worksheet, and the readings from the demo still waiting to be put in your table? Save to a file first (and download the readings as CSV) if you might need them.')
      : VDI18N.t('Clear your name, data and answers from this worksheet? Save to a file first if you might need them.');
    if (!confirm(ask)) return;
    reset(); blankAll(); received = null;
    try { localStorage.removeItem(KEY); localStorage.removeItem('vd-handoff:' + SLUG); localStorage.removeItem('vd-handoff-waiting:' + SLUG); } catch (_) {}
    lastRaw = null; base = null;
    setStatus(VDI18N.t('Cleared.')); checkHand(); replot(); progress(); checks();
  }

  /* ---------- graphs ---------- */
  addEventListener('resize', () => replot());
  let clipN = 0;
  function replot() { recalc(); if (!tables.some((T) => T && graphsTable(SLUG, T.index)) || plotFrame) return; plotFrame = requestAnimationFrame(() => { plotFrame = 0; tables.forEach((T) => T && T.runs.forEach((R) => R.graph && drawPlot(T, R))); checks(); }); }
  function graphBox(T, R, after) {
    R.axes = { x: '', y: '' };
    const pick = (k, label) => {
      const s = el('select', { class: 'ws-f ws-sel', 'aria-label': label, on: { change: () => { R.axes[k] = s.value; changed(); } } });
      R.axesSel = R.axesSel || {}; R.axesSel[k] = s; return s;
    };
    const curve = (CURVE_TABLES[SLUG] || []).indexOf(T.index) >= 0, fit = el('select', { class: 'ws-f ws-sel ws-fitsel', 'aria-label': 'Kind of fit', on: { change: () => { R.axes.fit = fit.value; changed(); } } },
      FIT_KINDS.map(([v, text]) => el('option', { value: v, text })));
    R.axesSel = R.axesSel || {}; R.axesSel.fit = fit;
    /* Log scales (2026-11-01): both axes in powers of ten, for data that spans many of them (Kepler's T² from Mercury to Pluto).
       Only the drawing changes: the fit and its numbers are the same as on ordinary axes. */
    const logBox = el('input', { type: 'checkbox', class: 'ws-f', 'aria-label': 'Log scales on both axes', on: { change: () => { R.axes.log = logBox.checked || undefined; changed(); } } });
    R.axesSel.log = logBox;
    R.graph = el('div', { 'data-i18n-skip': SKIP });
    const box = el('div', { class: 'ws-plot' }, [el('h3', { text: 'Graph' }),
      el('div', { class: 'ws-axes' }, [el('label', {}, ['Vertical axis (y) ', pick('y', 'Column for the vertical axis')]), el('label', {}, ['Horizontal axis (x) ', pick('x', 'Column for the horizontal axis')]), el('label', {}, [logBox, ' Log scales'])].concat(curve ? [] : [el('label', {}, ['Fit ', fit])].concat(UNC_ON ? [el('label', {}, ['Error bars on y ', pick('err', 'Column holding the uncertainty of each y value, for error bars and a weighted fit')])] : []))),
      R.graph]);
    after.appendChild(box);
    axesOptions(T, R);
  }
  /* the columns offered for each axis: the table's own and the student's added ones (kept chosen when still there) */
  function axesOptions(T, R) {
    if (!R.axesSel || !R.axesSel.x) return;
    ['x', 'y', 'err'].forEach((k) => {
      const s = R.axesSel[k], keep = R.axes[k];
      if (!s) return;
      s.innerHTML = '';
      s.appendChild(el('option', { value: '', text: k === 'err' ? 'none' : 'choose a column' }));
      for (let c = 0; c < T.ncol + R.xcols.length; c++) s.appendChild(el('option', { value: String(c), text: c < T.ncol ? pretty(T.shown[c]) || VDI18N.t('Column {n}', { n: c + 1 }) : pretty(colShown(T, R, c)) }));
      s.value = keep != null && +keep < T.ncol + R.xcols.length ? keep : '';
      R.axes[k] = s.value;
    });
  }
  const errOf = (R) => (UNC_ON && R.axes && R.axes.err != null ? R.axes.err : '');
  const setAxes = (R, a) => { if (!R.axesSel) return; R.axes = { x: (a && a.x) || '', y: (a && a.y) || '' }; if (a && a.fit && FIT_KINDS.some((k) => k[0] === a.fit)) R.axes.fit = a.fit; if (a && a.err) R.axes.err = a.err; if (a && a.log) R.axes.log = true; if (R.axesSel.log) R.axesSel.log.checked = !!R.axes.log; R.axesSel.x.value = R.axes.x; R.axesSel.y.value = R.axes.y; R.axesSel.fit.value = R.axes.fit || ''; if (R.axesSel.err) R.axesSel.err.value = R.axes.err || ''; };
  const numOf = (f) => { if (!f) return NaN; if (f.calc) return f.calc.num; const t = String(f.value).trim().replace('−', '-').replace(/,/g, ''); return t && /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? +t : NaN; };
  function fitLine(xs, ys) {
    const n = xs.length; if (n < 2) return null;
    const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
    let sxx = 0, sxy = 0; xs.forEach((x, i) => { sxx += (x - mx) * (x - mx); sxy += (x - mx) * (ys[i] - my); });
    if (!(sxx > 0)) return null;
    const b = sxy / sxx, res = xs.map((x, i) => ys[i] - (my - b * mx) - b * x), ss = res.reduce((q, r) => q + r * r, 0), s2 = n > 2 ? ss / (n - 2) : NaN;
    const ymax = Math.max(...ys.map(Math.abs)), exact = n > 2 && ss <= 1e-24 * n * ymax * ymax;    /* on the line to rounding error */
    let a = my - b * mx; if (exact && Math.abs(a) < 1e-9 * ymax) a = 0;
    return { b, a, res, n, exact, seB: Math.sqrt(s2 / sxx), seA: Math.sqrt(s2 * (1 / n + mx * mx / sxx)) };
  }
  /* least squares quadratic y = a + bx + cx², all three free, equal weights. Solved in u = (x − mean)/spread so the normal
     equations stay well conditioned, then carried back to a, b, c with their covariance (n − 3 degrees of freedom) */
  function fitQuad(xs, ys) {
    const n = xs.length; if (new Set(xs).size < 3) return null;
    const mx = xs.reduce((q, x) => q + x, 0) / n, sx = Math.sqrt(xs.reduce((q, x) => q + (x - mx) * (x - mx), 0) / n), us = xs.map((x) => (x - mx) / sx);
    const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => us.reduce((q, u) => q + Math.pow(u, i + j), 0))), v = [0, 1, 2].map((i) => us.reduce((q, u, k) => q + ys[k] * Math.pow(u, i), 0));
    const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const D = det(M); if (!(Math.abs(D) > 1e-12)) return null;
    const C = [0, 1, 2].map((i) => [0, 1, 2].map((j) => { const r = [0, 1, 2].filter((k) => k !== j), c = [0, 1, 2].filter((k) => k !== i);
      return ((i + j) % 2 ? -1 : 1) * (M[r[0]][c[0]] * M[r[1]][c[1]] - M[r[0]][c[1]] * M[r[1]][c[0]]) / D; }));   /* inverse of M (symmetric) */
    const p = C.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
    const J = [[1, -mx / sx, mx * mx / (sx * sx)], [0, 1 / sx, -2 * mx / (sx * sx)], [0, 0, 1 / (sx * sx)]];   /* (a, b, c) = J p */
    const [a0, b, c] = J.map((row) => row[0] * p[0] + row[1] * p[1] + row[2] * p[2]);
    let a = a0;
    const res = xs.map((x, i) => ys[i] - (p[0] + p[1] * us[i] + p[2] * us[i] * us[i])), ss = res.reduce((q, r) => q + r * r, 0), s2 = n > 3 ? ss / (n - 3) : NaN;
    const ymax = Math.max(...ys.map(Math.abs)), exact = n > 3 && ss <= 1e-24 * n * ymax * ymax;
    if (exact && Math.abs(a) < 1e-9 * ymax) a = 0;
    const se = J.map((row) => Math.sqrt(s2 * [0, 1, 2].reduce((q, i) => q + [0, 1, 2].reduce((r, j) => r + row[i] * C[i][j] * row[j], 0), 0)));
    return { quad: true, a, b, c, res, n, exact, seA: se[0], seB: se[1], seC: se[2], at: (x) => a + b * x + c * x * x };
  }
  /* value ± uncertainty: the uncertainty to 2 significant figures and the value to the same decimal place; powers of ten below
     0.001 and from 100000 up. exact: the points lie on the line to rounding error, so the standard error is zero */
  const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = (k) => (k < 0 ? '⁻' : '') + String(Math.abs(k)).split('').map((c) => SUPD[+c]).join('');
  function pm(v, e, unit, n, exact, k3) {   /* k3: true for a quadratic (three coefficients come from the points, not two), or the number of parameters */
    const np = k3 === true ? 3 : k3 || 2, u = unit ? ' ' + unit : '', need = np + 1, ok = UNC_ON && n >= need && !exact && e > 0 && isFinite(e);
    if (!UNC_ON) {   /* the value alone, to five significant figures (six when the points lie exactly on the curve) */
      const sg = exact ? 6 : 5, vr = +(+v).toPrecision(sg), a = Math.abs(vr), k = a > 0 && (a < 1e-3 || a >= 1e5) ? Math.floor(Math.log10(a)) : 0;
      if (k) return `${(vr / Math.pow(10, k)).toFixed(sg - 1)} × 10${sup(k)}${u}`;
      return `${vr.toFixed(a > 0 ? Math.max(0, sg - 1 - Math.floor(Math.log10(a))) : 0)}${u}`;   /* trailing zeros kept: 1.0000, not 1 */
    }
    const p = ok ? Math.floor(Math.log10(e)) - 1 : 0, vr = ok ? Math.round(v / Math.pow(10, p)) * Math.pow(10, p) : +v.toPrecision(exact ? 6 : 4);
    const big = Math.max(Math.abs(vr), ok ? e : 0);
    const k = big > 0 && (big < 1e-3 || big >= 1e5) ? +big.toExponential(3).split('e')[1] : 0, sc = Math.pow(10, k), tail = k ? ` × 10${sup(k)}` : '';
    if (!ok) return `${+(vr / sc).toPrecision(exact ? 6 : 4)}${tail}${u} ${exact ? (np > 2 ? VDI18N.t('± 0 (the points lie exactly on the curve)') : VDI18N.t('± 0 (the points lie exactly on the line)')) : VDI18N.t('(uncertainty needs at least {n} points)', { n: need })}`;
    const d = Math.max(0, k - p), r = (x) => (x / sc).toFixed(d);
    return `(${r(vr)} ± ${r(Math.round(e / Math.pow(10, p)) * Math.pow(10, p))})${tail}${u}`;
  }
  function ticks(lo, hi, n) {
    const span = hi - lo || Math.abs(hi) || 1, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0))), f = step0 / mag;
    const step = (f >= 5 ? 10 : f >= 2 ? 5 : f >= 1 ? 2 : 1) * mag, out = [];
    for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(+v.toPrecision(12));
    return out;
  }
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, a, txt) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; return e; };
  /* ticks on a log axis: each power of ten, or 1, 2, 5 steps inside a span of less than two of them */
  function logTicks(lo, hi, n) {
    const a = Math.log10(lo), b = Math.log10(hi), out = [];
    if (b - a < 2) { [1, 2, 5].forEach((m) => { for (let k = Math.floor(a); k <= Math.ceil(b); k++) { const v = m * Math.pow(10, k); if (v >= lo * (1 - 1e-9) && v <= hi * (1 + 1e-9)) out.push(+v.toPrecision(12)); } }); return out.sort((p, q) => p - q); }
    const step = Math.max(1, Math.ceil((Math.floor(b) - Math.ceil(a) + 1) / n));
    for (let k = Math.ceil(a); k <= b + 1e-9; k += step) out.push(+Math.pow(10, k).toPrecision(12));
    return out;
  }
  const tickText = (v) => { const k = Math.round(Math.log10(Math.abs(v))); return v > 0 && Math.abs(v - Math.pow(10, k)) < 1e-9 * v && (k >= 5 || k <= -3) ? '10' + sup(k) : String(v); };
  function axes(svg, box, xr, yr, xl, yl, nTy, lx, ly) {
    const tr = (on) => (on ? (v) => Math.log10(v) : (v) => v), fx = tr(lx), fy = tr(ly);
    const X = (v) => box.x + (fx(v) - fx(xr[0])) / (fx(xr[1]) - fx(xr[0])) * box.w, Y = (v) => box.y + box.h - (fy(v) - fy(yr[0])) / (fy(yr[1]) - fy(yr[0])) * box.h;
    svg.appendChild(sv('rect', { x: box.x, y: box.y, width: box.w, height: box.h, fill: '#fff', stroke: '#8c959f' }));
    (lx ? logTicks(xr[0], xr[1], 6) : ticks(xr[0], xr[1], 6)).forEach((v) => { svg.appendChild(sv('line', { x1: X(v), x2: X(v), y1: box.y, y2: box.y + box.h, stroke: '#eaeef2' }));
      svg.appendChild(sv('text', { x: X(v), y: box.y + box.h + 14, 'text-anchor': 'middle', 'font-size': 11, fill: '#57606a' }, lx ? tickText(v) : String(v))); });
    (ly ? logTicks(yr[0], yr[1], nTy) : ticks(yr[0], yr[1], nTy)).forEach((v) => { svg.appendChild(sv('line', { x1: box.x, x2: box.x + box.w, y1: Y(v), y2: Y(v), stroke: '#eaeef2' }));
      svg.appendChild(sv('text', { x: box.x - 5, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#57606a' }, ly ? tickText(v) : String(v))); });
    if (xl) svg.appendChild(sv('text', { x: box.x + box.w / 2, y: box.y + box.h + 30, 'text-anchor': 'middle', 'font-size': 12, fill: '#1f2328' }, xl));
    svg.appendChild(sv('text', { x: 12, y: box.y + box.h / 2, 'text-anchor': 'middle', 'font-size': 12, fill: '#1f2328', transform: `rotate(-90 12 ${box.y + box.h / 2})` }, yl));
    return { X, Y, ly, bottom: box.y + box.h };
  }
  const pad = (lo, hi, inc0) => { if (inc0) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); } const d = (hi - lo) || Math.abs(hi) || 1; return [lo - 0.08 * d, hi + 0.08 * d]; };
  function drawPlot(T, R) {
    const box = R.graph; box.innerHTML = '';
    if (box.parentNode) box.parentNode.classList.toggle('ws-noprint', R.axes.x === '' || R.axes.y === '');   /* no axes chosen: nothing to print */
    R.lastFit = null;
    if (R.axes.x === '' || R.axes.y === '') { box.appendChild(el('p', { class: 'ws-pnote', text: VDI18N.t('Choose a column for each axis to draw a graph of your data.') })); return; }
    const cx = +R.axes.x, cy = +R.axes.y, [xName, xUnit] = nameUnit(colShown(T, R, cx)), [yName, yUnit] = nameUnit(colShown(T, R, cy));
    const P = { xName, xUnit, yName, yUnit, title: VDI18N.t('{y} against {x}', { y: yName, x: xName }) };
    const pts = [], ce = errOf(R) === '' ? -1 : +errOf(R);
    R.rows.forEach((r, i) => {
      const val = (c) => (r.cells[c] ? numOf(r.cells[c]) : numOf({ value: T.tpl[i] && T.tpl[i][c] ? T.tpl[i][c].text : '' }));
      const x = val(cx), y = val(cy);
      if (isFinite(x) && isFinite(y)) pts.push([x, y, ce >= 0 ? Math.abs(val(ce)) : NaN]);
    });
    const logOn = !!R.axes.log, nAll = pts.length;
    if (logOn) for (let i = pts.length - 1; i >= 0; i--) if (!(pts[i][0] > 0 && pts[i][1] > 0)) pts.splice(i, 1);   /* zero and below have no place on a log scale */
    if (!pts.length && logOn && nAll) { box.appendChild(el('p', { class: 'ws-warn2', text: VDI18N.t('Log scales need numbers greater than zero in both columns. Turn off Log scales to draw these points.') })); return; }
    if (!pts.length) { box.appendChild(el('p', { class: 'ws-pnote', text: VDI18N.t('No row has a number in both columns yet. Each row with a number for {x} and for {y} is a point.', { x: xName, y: yName }) })); return; }
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const errName = ce >= 0 ? nameUnit(colShown(T, R, ce))[0] : '', sigOK = ce >= 0 && pts.every((p) => p[2] > 0 && isFinite(p[2])), sig = sigOK ? pts.map((p) => p[2]) : null;
    const sameX = xs.every((x) => x === xs[0]);
    const curve = (CURVE_TABLES[SLUG] || []).indexOf(T.index) >= 0;
    const kind = curve ? '' : R.axes.fit || '', quad = kind === 'quad', few = quad && !sameX && new Set(xs).size < 3;
    /* the other curves: worked out again only when the points or the kind change */
    let g = null;
    if (!sameX && !curve && kind && !quad) { const key = kind + '|' + xs.join(',') + '|' + ys.join(',') + '|' + (sig ? sig.join(',') : ''); if (R.fitKey !== key) { R.fitKey = key; R.fitOut = WSF.fit(kind, xs, ys, sig); } g = R.fitOut; }
    const f = sameX || curve ? null : quad ? (sig ? WSF.wquad(xs, ys, sig) : fitQuad(xs, ys)) : kind ? (g && !g.bad ? g : null) : sig ? WSF.wline(xs, ys, sig) : fitLine(xs, ys);
    R.lastFit = f;   /* the self checks read the slope and intercept the student sees */
    const W = Math.round(Math.min(640, Math.max(330, R.graph.parentNode.clientWidth || 640))), H = f ? 380 : 270, /* drawn at the page's width so the labels stay readable on a phone */ svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': VDI18N.t('{title}, {n} points', { title: P.title, n: pts.length }) });
    const lpad = (lo, hi) => { const a = Math.log10(lo), b = Math.log10(hi), d = Math.max(b - a, 0.3); return [Math.pow(10, a - 0.06 * d), Math.pow(10, b + 0.06 * d)]; };
    const xr = logOn ? lpad(Math.min(...xs), Math.max(...xs)) : pad(Math.min(...xs), Math.max(...xs), true), yr = logOn ? lpad(Math.min(...ys), Math.max(...ys)) : sig ? pad(Math.min(...ys.map((y, i) => y - sig[i])), Math.max(...ys.map((y, i) => y + sig[i])), true) : pad(Math.min(...ys), Math.max(...ys), true);
    /* an error bar: a line from y − σ to y + σ with short caps */
    const bar = (Ax, x, y, s) => { const x0 = Ax.X(x), y0 = Ax.ly && y - s <= 0 ? Ax.bottom : Ax.Y(y - s), y1 = Ax.Y(y + s); svg.appendChild(sv('path', { d: `M${x0},${y0}V${y1}M${x0 - 3},${y0}h6M${x0 - 3},${y1}h6`, stroke: '#cf222e', 'stroke-width': 1.2, fill: 'none' })); };
    const lab = (n, u) => (u ? `${n} (${u})` : n);
    const A = axes(svg, { x: 62, y: 10, w: W - 80, h: 210 }, xr, yr, f ? '' : lab(P.xName, P.xUnit), lab(P.yName, P.yUnit), 5, logOn, logOn);
    if (f && !f.quad && !f.kind && !logOn) svg.appendChild(sv('line', { x1: A.X(xr[0]), y1: A.Y(f.a + f.b * xr[0]), x2: A.X(xr[1]), y2: A.Y(f.a + f.b * xr[1]), stroke: '#1f6feb', 'stroke-width': 2 }));
    if (f && (f.quad || f.kind || logOn)) {   /* the curve, clipped to the plot box (a straight line too, on log scales) */
      const at = f.at || ((x) => f.a + f.b * x), xAt = (u) => (logOn ? Math.pow(10, Math.log10(xr[0]) + (Math.log10(xr[1]) - Math.log10(xr[0])) * u) : xr[0] + (xr[1] - xr[0]) * u);
      const id = 'wsclip' + (++clipN), cp = sv('clipPath', { id }); cp.appendChild(sv('rect', { x: 62, y: 10, width: W - 80, height: 210 })); svg.appendChild(cp);
      /* drawn in pieces where the curve exists (xⁿ and ln x stop at x = 0), its height held to a few plot heights */
      const N = f.kind || logOn ? 400 : 120, segs = [[]];
      for (let i = 0; i <= N; i++) { const x = xAt(i / N), y = at(x); if (isFinite(y) && (!logOn || y > 0)) segs[segs.length - 1].push(`${A.X(x)},${Math.max(-2000, Math.min(2000, A.Y(y)))}`); else if (segs[segs.length - 1].length) segs.push([]); }
      segs.filter((g) => g.length > 1).forEach((g) => svg.appendChild(sv('polyline', { points: g.join(' '), fill: 'none', stroke: '#1f6feb', 'stroke-width': 2, 'clip-path': `url(#${id})` })));
    }
    if (curve) svg.appendChild(sv('polyline', { points: pts.slice().sort((p, q) => p[0] - q[0]).map(([x, y]) => `${A.X(x)},${A.Y(y)}`).join(' '), fill: 'none', stroke: '#1f6feb', 'stroke-width': 1.5 }));
    const dot = curve && pts.length > 40 ? 2.5 : 4.5;
    if (sig) pts.forEach(([x, y], i) => bar(A, x, y, sig[i]));
    pts.forEach(([x, y]) => svg.appendChild(sv('circle', { cx: A.X(x), cy: A.Y(y), r: dot, fill: '#cf222e', stroke: '#fff', 'stroke-width': dot > 3 ? 1 : 0.5 })));
    if (f) {
      const m = Math.max(...f.res.map((r, i) => Math.abs(r) + (sig ? sig[i] : 0))) || 1, B = axes(svg, { x: 62, y: 250, w: W - 80, h: 90 }, xr, [-1.25 * m, 1.25 * m], lab(P.xName, P.xUnit), lab(VDI18N.t('residual'), P.yUnit), 4, logOn, false);
      svg.appendChild(sv('line', { x1: B.X(xr[0]), x2: B.X(xr[1]), y1: B.Y(0), y2: B.Y(0), stroke: '#1f6feb', 'stroke-width': 1.5 }));
      if (sig) xs.forEach((x, i) => bar(B, x, f.res[i], sig[i]));
      xs.forEach((x, i) => svg.appendChild(sv('circle', { cx: B.X(x), cy: B.Y(f.res[i]), r: 3.5, fill: '#cf222e' })));
    }
    box.appendChild(svg);
    if (logOn && pts.length < nAll) box.appendChild(el('p', { class: 'ws-warn2', text: VDI18N.t('Rows left off the log scales and out of the fit, because a column holds zero or less: {n}.', { n: nAll - pts.length }) }));
    if (ce >= 0 && !sigOK) box.appendChild(el('p', { class: 'ws-warn2', text: VDI18N.t('Error bars need a positive number in {col} on every plotted row; until then the points are drawn and fitted without them.', { col: errName }) }));
    if (sameX) { box.appendChild(el('p', { class: 'ws-warn2', text: VDI18N.t('Every point has the same {x} ({value}), so there is no slope to fit. Use rows where {x} changes, or choose another column.', { x: P.xName, value: xs[0] + (P.xUnit ? ' ' + P.xUnit : '') }) })); return; }
    if (curve) { box.appendChild(el('p', { class: 'ws-pnote', text: VDI18N.t('{n} points, joined in order of {x}. No line is fitted: this is a curve, not a straight line. Read its features from the graph.', { n: pts.length, x: P.xName }) })); return; }
    if (few) { box.appendChild(el('p', { class: 'ws-warn2', text: VDI18N.t('A quadratic needs points at three or more different values of {x}.', { x: P.xName }) })); return; }
    if (kind && !quad && !f) {
      const label = FIT_KINDS.find((k) => k[0] === kind)[1].split(',')[0];
      box.appendChild(el('p', { class: 'ws-warn2', text: g && g.bad === 'positive' ? VDI18N.t('A {fit} fit needs every {x} to be greater than zero.', { fit: label, x: P.xName })
        : g && g.bad === 'few' ? VDI18N.t('A {fit} fit needs points at {n} or more different values of {x}.', { fit: label, n: g.need, x: P.xName })
        : VDI18N.t('The {fit} fit could not settle on these points. Check the columns, or try another kind of fit.', { fit: label }) }));
      return;
    }
    if (!f) return;
    if (f.kind) { P.errName = errName; fitText(box, f, P); return; }
    const wrap = (u) => (/[\/\s]/.test(u) ? `(${u})` : u); /* (m/s)/kg, AU/(solar masses) */
    const su = P.yUnit === null || P.xUnit === null ? '' : P.yUnit && P.xUnit ? `${wrap(P.yUnit)}/${wrap(P.xUnit)}` : P.yUnit || (P.xUnit ? `1/${wrap(P.xUnit)}` : '');
    const sq = (u) => (/[\/\s²³]/.test(u) ? `(${u})²` : u + '²'); /* (m/s)², not m/s² */
    const cu = P.yUnit === null || P.xUnit === null ? '' : P.yUnit && P.xUnit ? `${wrap(P.yUnit)}/${sq(P.xUnit)}` : P.yUnit || (P.xUnit ? `1/${sq(P.xUnit)}` : '');
    const lines = f.quad ? [['a', f.a, f.seA, P.yUnit], ['b', f.b, f.seB, su], ['c', f.c, f.seC, cu]] : [['slope', f.b, f.seB, su], ['intercept', f.a, f.seA, P.yUnit]];
    const res = el('p', { class: 'ws-res' });
    if (f.quad) { res.appendChild(el('b', { text: VDI18N.t('fit: ') })); res.appendChild(document.createTextNode(`${P.yName} = a + b·${P.xName} + c·${P.xName}²`)); }
    lines.forEach(([name, v, e, u], i) => { if (i || f.quad) res.appendChild(el('br')); res.appendChild(el('b', { text: (name === 'slope' ? VDI18N.t('slope') : name === 'intercept' ? VDI18N.t('intercept') : name) + ': ' })); res.appendChild(document.createTextNode(pm(v, e, u, f.n, f.exact, f.quad))); });
    box.appendChild(res);
    if (f.weighted) { chiText(box, f, errName); return; }
    if (!UNC_ON) { box.appendChild(el('p', { class: 'ws-pnote', text: f.quad
      ? VDI18N.t('{n} points. Least squares quadratic y = a + bx + cx² with all three coefficients free and equal weights. What the coefficients tell you is for you to work out.', { n: f.n })
      : VDI18N.t('{n} points. Least squares line with a free intercept and equal weights. What the slope tells you is for you to work out.', { n: f.n }) })); return; }
    box.appendChild(el('p', { class: 'ws-pnote', text: f.quad
      ? VDI18N.t('{n} points. Least squares quadratic y = a + bx + cx² with all three coefficients free and equal weights; uncertainties are standard errors from the scatter about the curve (n − 3 degrees of freedom). What the coefficients tell you is for you to work out.', { n: f.n })
      : VDI18N.t('{n} points. Least squares line with a free intercept and equal weights; uncertainties are standard errors from the scatter about the line (n − 2 degrees of freedom). What the slope tells you is for you to work out.', { n: f.n }) }));
  }

  /* χ² of a fit weighted by the error bars, and how the fit was made */
  function chiText(box, f, errName, extra) {
    const k = f.n - f.nu, g = (v) => (v >= 1e4 || (v > 0 && v < 1e-3) ? v.toExponential(2) : +v.toPrecision(3));
    const res = el('p', { class: 'ws-res' });
    res.appendChild(el('b', { text: 'χ²: ' })); res.appendChild(document.createTextNode(f.nu === 1 ? VDI18N.t('{chi2} for ν = 1 degree of freedom', { chi2: g(f.chi2) }) : VDI18N.t('{chi2} for ν = {nu} degrees of freedom', { chi2: g(f.chi2), nu: f.nu })));
    if (f.nu > 0) { res.appendChild(el('br')); res.appendChild(el('b', { text: 'χ²/ν: ' })); res.appendChild(document.createTextNode(String(g(f.chi2 / f.nu))));
      res.appendChild(el('br')); res.appendChild(el('b', { text: VDI18N.t('P(χ² this large or larger): ') })); res.appendChild(document.createTextNode(String(g(f.P)))); }
    box.appendChild(res);
    box.appendChild(el('p', { class: 'ws-pnote', text: (f.kind
      ? VDI18N.t('{n} points with error bars from {col}. Weighted least squares: each point counts with weight 1/σ², all {k} parameters free, found by a search over starting values and then iteration (Levenberg–Marquardt). The uncertainties come from the error bars alone, not from the scatter. χ² = Σ((y − fit)/σ)², ν = n − {k}, and P is the chance of a χ² at least this large if the curve is right and the error bars are true. {note} What the numbers tell you is for you to work out.', { n: f.n, col: errName, k, note: extra || '' })
      : VDI18N.t('{n} points with error bars from {col}. Weighted least squares: each point counts with weight 1/σ², all {k} parameters free. The uncertainties come from the error bars alone, not from the scatter. χ² = Σ((y − fit)/σ)², ν = n − {k}, and P is the chance of a χ² at least this large if the curve is right and the error bars are true. {note} What the numbers tell you is for you to work out.', { n: f.n, col: errName, k, note: extra || '' })).replace(/  +/g, ' ') }));
  }
  /* the parameters of a WSF.fit curve, each with its unit, and how the fit was made */
  const FIT_UNITS = { exp: 'yxy', rise: 'yxy', log: 'yy', power: 'p-', sine: 'yiry', damped: 'yxiry', resonance: 'yx-', gauss: 'yxxy', slit: 'yxxy' };
  const FIT_NOTES = {
    exp: VDI18N.t('A negative τ means the curve grows instead of decaying.'),
    rise: VDI18N.t('C is the value at x = 0 and C + A the value it levels off at; a negative τ means it runs away instead.'),
    log: VDI18N.t('Every x must be greater than zero.'),
    power: VDI18N.t('There is no offset: the curve goes through the origin when n > 0. Every x must be greater than zero.'),
    sine: VDI18N.t('f is searched up to one cycle for every two point spacings (faster waves look the same at these points); φ is in radians.'),
    damped: VDI18N.t('f is searched up to one cycle for every two point spacings; φ is in radians; a negative τ means the swing grows.'),
    resonance: VDI18N.t('The amplitude of a driven oscillator against driving frequency (x): A is the response far below x₀, Q the quality factor. There is no offset.'),
    gauss: '',
    slit: VDI18N.t('w is the distance from the center of the central peak to its first zero.') };
  function fitText(box, f, P) {
    const none = P.yUnit === null || P.xUnit === null, wrap = (u) => (/[\/\s]/.test(u) ? `(${u})` : u);
    const U = { y: none ? '' : P.yUnit, x: none ? '' : P.xUnit, i: none || !P.xUnit ? '' : `1/${wrap(P.xUnit)}`, r: 'rad', '-': '',
      p: none ? '' : P.yUnit && P.xUnit ? `${wrap(P.yUnit)}/${wrap(P.xUnit)}ⁿ` : P.yUnit || (P.xUnit ? `1/${wrap(P.xUnit)}ⁿ` : '') };
    const res = el('p', { class: 'ws-res' });
    res.appendChild(el('b', { text: VDI18N.t('fit: ') })); res.appendChild(document.createTextNode(VDI18N.t('{form}, with y = {y} and x = {x}', { form: f.form, y: P.yName, x: P.xName })));
    f.names.forEach((nm, i) => { res.appendChild(el('br')); res.appendChild(el('b', { text: nm + ': ' })); res.appendChild(document.createTextNode(pm(f.p[i], f.se[i], U[FIT_UNITS[f.kind][i]], f.n, f.exact, f.npar))); });
    box.appendChild(res);
    if (f.weighted) { chiText(box, f, P.errName, FIT_NOTES[f.kind]); return; }
    if (!UNC_ON) { box.appendChild(el('p', { class: 'ws-pnote', text: VDI18N.t('{n} points. Least squares fit with all {k} parameters free and equal weights, found by a search over starting values and then iteration (Levenberg–Marquardt). {note} What the parameters tell you is for you to work out.', { n: f.n, k: f.npar, note: FIT_NOTES[f.kind] }).replace(/  +/g, ' ') })); return; }
    box.appendChild(el('p', { class: 'ws-pnote', text: VDI18N.t('{n} points. Least squares fit with all {k} parameters free and equal weights, found by a search over starting values and then iteration (Levenberg–Marquardt); uncertainties are standard errors from the scatter about the curve (n − {k} degrees of freedom) and the curvature of the fit at its best values. {note} What the parameters tell you is for you to work out.', { n: f.n, k: f.npar, note: FIT_NOTES[f.kind] }).replace(/  +/g, ' ') }));
  }

  /* ---------- readings from the demo ---------- */
  const HKEY = 'vd-handoff:' + SLUG, MAP = FROM_DEMO[SLUG], dT = MAP && tables[0];
  const handBox = el('div', { class: 'ws ws-hand ws-noprint tex2jax_ignore', role: 'status', hidden: true, 'data-i18n-skip': SKIP });
  if (dT) dT.first.parentNode.insertBefore(handBox, dT.first);
  let handHidden = null;
  const okHand = (h) => !!(h && h.sent && Array.isArray(h.rows) && Array.isArray(h.columns));
  function readHand() { try { const h = JSON.parse(localStorage.getItem(HKEY) || 'null'); return okHand(h) ? h : null; } catch (_) { return null; } }
  /* Series a demo sent before this page took the one before them (VD.handoff in demos/lib/vd.js keeps up to 20): offered below
     the newest, each to put in the table or discard, so no export is lost (GPT review VD0-D02, 2026-12-28). */
  const WKEY = 'vd-handoff-waiting:' + SLUG;
  function readWaiting() { try { const w = JSON.parse(localStorage.getItem(WKEY) || '[]'); return Array.isArray(w) ? w.filter(okHand) : []; } catch (_) { return []; } }
  function dropWaiting(h) { try { const w = readWaiting().filter((x) => x.sent !== h.sent); if (w.length) localStorage.setItem(WKEY, JSON.stringify(w)); else localStorage.removeItem(WKEY); } catch (_) {} }
  const sentWhen = (h) => { const t = new Date(h.sent).toLocaleString([], { dateStyle: 'medium', timeStyle: 'medium' }), n = h.rows.length;
    return n === 1 ? VDI18N.t('1 row, sent {when}.', { when: t }) : VDI18N.t('{n} rows, sent {when}.', { n, when: t }); };
  const srcOf = (h) => h.demo + ':' + (h.series || '');
  const handTarget = (h) => { for (const T of tables) { const R = T && T.runs.find((x) => x.source === srcOf(h)); if (R) return R; } return null; };
  /* E14 (GPT VE7-VE9, 2026-12-29): readings from another setup of the demo (a Beam in water run for a stopping power table, a
     single star for a cluster table) are not offered for the table (only as CSV, or "Put them in anyway"), with a line saying
     so. They are marked by what the table would get, not by column names, since one map often serves several setups and a
     column of the other setup is rightly absent (GPT VL-02, 2026-12-29: Hall rows have no orbit timer, the plank no sign cable,
     Gauss's Law flux rows no prediction while Show predicted flux is off): a mapped value that comes out "undefined" or NaN, or
     nothing at all in any column but the first for every row. */
  function fits(h) {
    const { cols } = route(h), meta = h.meta || {};
    const recs = h.rows.map((vals) => { const r = {}; h.columns.forEach((n, k) => { r[n] = vals[k] != null ? vals[k] : ''; }); return r; });
    const val = (m, r) => { if (m == null || m === 'row') return ''; let v; try { v = typeof m === 'function' ? m(r, meta) : m[0] === '#' ? meta[m.slice(1)] : r[m]; } catch (_) { v = ''; } return v == null ? '' : String(v); };
    const bad = recs.some((r) => cols.some((m) => typeof m === 'function' && /\bundefined\b|\bNaN\b/.test(val(m, r))));
    const empty = recs.length > 0 && recs.every((r) => cols.slice(1).every((m) => val(m, r).trim() === ''));
    if (!bad && !empty) return { ok: true };
    return { ok: false, absent: cols.filter((m) => typeof m === 'string' && m[0] !== '#' && m !== 'row' && h.columns.indexOf(m) < 0) };
  }
  function checkHand() {
    if (!dT) return;
    handBox.innerHTML = '';
    const h = readHand(), fresh = h && h.sent !== received && h.sent !== handHidden;
    /* GPT VL-08 (2026-12-29): oldest first, as Ground State does, so a student who takes the top offer each time gets the copies
       in the order the series were taken (Copy 1 is the first series); the newest set comes last. Times show seconds, since
       several series are often sent within a minute. */
    const waiting = readWaiting().filter((x) => x.sent !== received && (!h || x.sent !== h.sent));
    if (!fresh && !waiting.length) { handBox.hidden = true; return; }
    waiting.forEach((w) => {
      const target = handTarget(w), fit = fits(w);
      handBox.appendChild(el('p', { class: 'ws-hand-old' }, [el('strong', { text: VDI18N.t('Earlier readings, not yet in your table: ') }), sentWhen(w)]));
      if (!fit.ok) handBox.appendChild(misfit(fit));
      handBox.appendChild(el('div', { class: 'ws-btns' }, [
        el('button', { type: 'button', class: fit.ok ? 'ws-btn' : 'ws-btn ws-quiet', text: !fit.ok ? VDI18N.t('Put them in anyway') : target ? VDI18N.t('Update my table with these readings') : VDI18N.t('Put these readings in my table'), on: { click: () => takeHand(w, true) } }),
        el('button', { type: 'button', class: 'ws-btn', text: VDI18N.t('Download them as CSV'), on: { click: () => download(w.csvName || SLUG + '-readings.csv', w.csv || '', 'text/csv') } }),
        el('button', { type: 'button', class: 'ws-btn ws-quiet', text: VDI18N.t('Discard'), on: { click: () => { if (confirm(VDI18N.t('Discard these readings? They cannot be brought back.'))) { dropWaiting(w); checkHand(); } } } })]));
    });
    if (fresh) showFresh(h);
    handBox.hidden = false;
  }
  function misfit(fit) {
    return el('p', { class: 'ws-note ws-warn', text: fit.absent && fit.absent.length ? VDI18N.t('These readings do not fit this table: they have no {cols} column. They probably come from another setup of the demo; check the Procedure for the setup to use, and export again from it.', { cols: fit.absent.join(', ') })
      : VDI18N.t('These readings do not fit this table: some of its columns would come out empty or "undefined". They probably come from another setup of the demo; check the Procedure for the setup to use, and export again from it.') });
  }
  function showFresh(h) {
    const target = handTarget(h), fit = fits(h);
    handBox.appendChild(el('p', {}, [el('strong', { text: /^The /.test(MAP.demo) ? VDI18N.t('New readings from {demo} demo: ', { demo: VDI18N.t(MAP.demo) }) : VDI18N.t('New readings from the {demo} demo: ', { demo: VDI18N.t(MAP.demo) }) }),
      sentWhen(h)]));
    handBox.appendChild(el('div', { class: 'ws-btns' }, [
      el('button', { type: 'button', class: fit.ok ? 'ws-btn ws-main' : 'ws-btn ws-quiet', text: !fit.ok ? VDI18N.t('Put them in anyway') : target ? VDI18N.t('Update my table with these readings') : VDI18N.t('Put these readings in my table'), on: { click: () => takeHand(h) } }),
      el('button', { type: 'button', class: 'ws-btn', text: VDI18N.t('Download them as CSV'), on: { click: () => download(h.csvName || SLUG + '-readings.csv', h.csv || '', 'text/csv') } }),
      el('button', { type: 'button', class: 'ws-btn ws-quiet', text: VDI18N.t('Not now'), on: { click: () => { handHidden = h.sent; checkHand(); } } })]));
    if (!fit.ok) handBox.insertBefore(misfit(fit), handBox.lastChild);
    else if (target) handBox.appendChild(el('p', { class: 'ws-note', text: target.label ? VDI18N.t("Updating replaces the demo's columns in copy {n} with these readings; your other columns and notes stay.", { n: Math.max(0, ...tables.map((T) => (T ? T.runs.indexOf(target) : -1))) + 1 }) : VDI18N.t("Updating replaces the demo's columns in the table with these readings; your other columns and notes stay.") }));
  }
  /* The demo sends every reading of its current series (it starts a new series at Clear), so a later export of the same series
     replaces the earlier one in the same table instead of adding duplicates, and a new series goes into a new copy of the table. */
  /* A map may send some series to another data table: MAP.alt = [{ table: <index of the data table>, when: (rows, meta) => true for
     the series that belong there, cols: [as cols] }]; rows are keyed by CSV column. Otherwise everything goes to the first table. */
  function route(h) {
    const recs = h.rows.map((vals) => { const r = {}; h.columns.forEach((n, k) => { r[n] = vals[k] == null ? '' : vals[k]; }); return r; });
    const a = (MAP.alt || []).find((x) => tables[x.table] && x.when(recs, h.meta || {}));
    return a ? { T: tables[a.table], cols: a.cols } : { T: dT, cols: MAP.cols };
  }
  function takeHand(h, old) {
    const src = h.demo + ':' + (h.series || '');
    const meta = h.meta || {}, { T: dT, cols } = route(h);
    const get = cols.map((m) => (m == null ? null : typeof m === 'function' ? m : m[0] === '#' ? () => meta[m.slice(1)] : (r) => r[m]));
    const filled = (R) => R.source || R.rows.some((r) => get.some((g, c) => g && r.cells[c] && r.cells[c].value)); /* the demo's columns already used */
    /* GPT VE7-VE9 E06 (2026-12-29): a later send of the same series can belong in another table (Atwood: one pair goes to Table 1,
       five pairs with one difference to Table 2). The copy it filled before is emptied of the demo's columns (the student's own
       columns and notes stay) and, when nothing of the student's is left in an added copy, removed, so no stale copy stays. */
    tables.forEach((T0) => { if (!T0 || T0 === dT) return; T0.runs.slice().forEach((R0) => { if (R0.source !== src) return;
      const a = (MAP.alt || []).find((x) => tables[x.table] === T0), c0 = T0 === tables[0] || !a ? MAP.cols : a.cols;
      R0.rows.forEach((r) => c0.forEach((m, c) => { if (m != null && r.cells[c]) r.cells[c].wsSet(''); }));
      R0.source = null;
      const mine = R0.notes.value.replace(h.note || '\u0000', '').trim() || R0.xcols.length || R0.rows.some((r) => r.cells.some((f) => f && f.value));
      if (!mine && T0.runs.indexOf(R0) > 0) { R0.wrap.remove(); T0.runs.splice(T0.runs.indexOf(R0), 1); syncOriginal(T0); }
      else if (!mine && R0.label) R0.label.wsSet('');
    }); });
    let R = dT.runs.find((x) => x.source === src);
    if (!R) {
      R = dT.runs[0].removed || filled(dT.runs[0]) ? addRun(dT) : dT.runs[0];
      if (R.label && !R.label.value) R.label.wsSet(/^The /.test(MAP.demo) ? VDI18N.t('Readings from {demo} demo', { demo: VDI18N.t(MAP.demo) }) : VDI18N.t('Readings from the {demo} demo', { demo: VDI18N.t(MAP.demo) }));
      R.source = src;
      if (R.wrap) typeset(R.wrap);
    }
    h.rows.forEach((vals, i) => {
      const row = R.rows[i] || newRow(dT, R), rec = {};
      h.columns.forEach((name, k) => { rec[name] = vals[k] == null ? '' : vals[k]; });
      get.forEach((g, c) => { if (g && row.cells[c]) { let v; try { v = g(rec, meta); } catch (_) { v = ''; } row.cells[c].wsSet(v == null ? '' : v); } });
    });
    for (let i = h.rows.length; i < R.rows.length; i++) get.forEach((g, c) => { if (g && R.rows[i].cells[c]) R.rows[i].cells[c].wsSet(''); });
    if (h.note && R.notes.value.indexOf(h.note) < 0) R.notes.wsSet(R.notes.value ? R.notes.value + '\n' + h.note : h.note);
    /* The readings leave the demo's waiting slots only once the table holding them is saved; when the save fails they stay
       offered (and the warning stays), so a reload loses nothing (GPT VE7-VE9 E01, 2026-12-29). */
    const was = received;
    if (!old) received = h.sent;
    const ok = save();
    if (ok && old) dropWaiting(h);
    if (!ok) received = was;
    checkHand(); replot(); progress(); checks();
    if (!ok) setStatus(VDI18N.t('These readings are in your table on screen but could not be saved: this browser is blocking storage or it is full. They are still waiting from the demo, so nothing is lost if you reload; use Save to a file or Download them as CSV before you leave.'), true);
    else setStatus(/^The /.test(MAP.demo) ? VDI18N.t('{n} readings from {demo} demo are in your table.', { n: h.rows.length, demo: VDI18N.t(MAP.demo) }) : VDI18N.t('{n} readings from the {demo} demo are in your table.', { n: h.rows.length, demo: VDI18N.t(MAP.demo) }));
    (R.wrap || R.table).scrollIntoView({ block: 'nearest' });
  }
  window.addEventListener('storage', (e) => {
    if (e.key === HKEY || e.key === WKEY) checkHand();
    /* another tab saved this worksheet: show its changes here, and save the merge if this tab had changes of its own (E03) */
    if (e.key === KEY && e.newValue !== lastRaw) {
      const pending = !!saveTimer, n = syncIn(e.newValue);
      if (pending || n || syncAhead) save(); else setStatus(VDI18N.t('Updated with changes made in another tab of this worksheet.'));
    }
  });

  /* ---------- start ---------- */
  let stored = null;
  try { lastRaw = localStorage.getItem(KEY); stored = JSON.parse(lastRaw || 'null'); base = stored; remember(stored); } catch (_) { storageOK = false; }
  if (stored) { apply(stored); setStatus(VDI18N.t('Your work from {when} is back.', { when: new Date(stored.saved).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) })); }
  else if (!storageOK) setStatus(VDI18N.t('This browser is blocking storage (a private window?), so nothing is saved as you type. Use Save to a file.'), true);
  else setStatus(VDI18N.t('Nothing typed yet. Your work saves in this browser as you type.'));
  checkHand(); replot(); progress(); checks();

  /* ---------- parts (PARTS above) ---------- */
  (function parts() {
    const P = PARTS[SLUG]; if (!P) return;
    const sec = (id) => sections.find((x) => x.id === id);
    const proc = sec('procedure'), data = sec('data'), ana = sec('analysis');
    if (!proc) return;
    const leads = proc.nodes.filter((n) => n.tagName === 'P' && n.firstElementChild && n.firstElementChild.tagName === 'STRONG' && n.firstChild === n.firstElementChild);
    const most = Math.max(0, ...(P.tables || []), ...(P.analysis || []));
    if (!leads.length || most !== leads.length) { console.warn('worksheet parts: ' + leads.length + ' bold led Procedure paragraphs, map has ' + most + ' parts'); return; }
    const holder = el('div', { class: 'ws-parts' }); leads[0].parentNode.insertBefore(holder, leads[0]);
    const N = leads.length, items = ana ? ana.nodes.filter((n) => n.tagName === 'OL').flatMap((ol) => [...ol.children].filter((li) => li.tagName === 'LI')) : [];
    const sub = (t) => el('h3', { class: 'ws-part-sub', text: t });
    /* a heading's own words, without the progress tag this script added to it */
    const name = (h) => { const c = h.cloneNode(true); c.querySelectorAll('.ws-h2tag, .anchorjs-link').forEach((x) => x.remove()); return c.textContent.trim(); };
    const box = [];
    for (let k = 0; k < N; k++) {
      const s = el('section', { class: 'ws-part', id: 'part-' + (k + 1), 'aria-labelledby': 'part-' + (k + 1) + '-h' },
        [el('h2', { class: 'ws-part-h', id: 'part-' + (k + 1) + '-h', text: VDI18N.t('Part {n}', { n: k + 1 }) }), sub(name(proc.h))]);
      box.push(s);
    }
    /* each part's procedure: its bold led paragraph and what follows it, up to the next one */
    proc.nodes.forEach((n) => { const k = leads.reduce((a, l, i) => (l === n || l.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING ? i : a), -1); if (k >= 0) box[k].appendChild(n); });
    /* data tables: the table, the readings box before the first one, and everything built after it (copies, graph) */
    const dataH = data ? name(data.h) : 'Data';
    /* a caption or note under Data goes with the table after it (one after the last table goes with that table) */
    const pre = new Map(), post = [];
    if (data) { let buf = []; data.nodes.forEach((n) => { if (n.tagName === 'TABLE') { pre.set(n, buf); buf = []; } else if (!n.classList.contains('ws-hand')) buf.push(n); }); post.push(...buf); }
    const lastT = tables.filter((T) => T.first && pre.has(T.first)).pop();
    tables.forEach((T, i) => {
      const k = (P.tables || [])[i]; if (!k || !box[k - 1] || !T.first) return;
      if (!box[k - 1].querySelector(':scope > .ws-part-sub.ws-data')) { const h = sub(dataH); h.classList.add('ws-data'); box[k - 1].appendChild(h); }
      (pre.get(T.first) || []).forEach((n) => box[k - 1].appendChild(n));
      const prev = T.first.previousElementSibling;
      if (prev && prev.classList.contains('ws-hand')) box[k - 1].appendChild(prev);
      box[k - 1].appendChild(T.first); if (T.box) box[k - 1].appendChild(T.box);
      if (T === lastT) post.forEach((n) => box[k - 1].appendChild(n));
    });
    /* analysis items, with their numbers, in runs of consecutive items */
    const anaH = ana ? name(ana.h) : 'Analysis';
    let ol = null, lastK = 0;
    items.forEach((li, i) => {
      const k = (P.analysis || [])[i]; if (!k || !box[k - 1]) { ol = null; return; }
      if (!ol || k !== lastK) {
        if (!box[k - 1].querySelector(':scope > .ws-part-sub.ws-ana')) { const h = sub(anaH); h.classList.add('ws-ana'); box[k - 1].appendChild(h); }
        ol = el('ol', { start: String(i + 1) }); box[k - 1].appendChild(ol); lastK = k;
      }
      ol.appendChild(li);
    });
    /* Procedure, Data and Analysis keep their headings only if something is left under them */
    box.forEach((b) => holder.appendChild(b));
    [proc, data, ana].forEach((x) => { if (!x) return;
      x.nodes.forEach((n) => { if (n.tagName === 'OL' && !n.children.length) n.remove(); });
      const left = x.nodes.some((n) => n.isConnected && n.parentNode === x.h.parentNode && !(n.tagName === 'P' && !n.textContent.trim()));
      if (!left) x.h.classList.add('ws-parted');
    });
    /* an emptied heading stays as a place to jump to (Your progress links to it): before the parts, the first table and the
       first Analysis item */
    const at = (x, el2) => { if (x && x.h.classList.contains('ws-parted') && el2) el2.parentNode.insertBefore(x.h, el2); };
    at(proc, holder); at(data, document.querySelector('.ws-parts .ws-data')); at(ana, document.querySelector('.ws-parts .ws-ana'));
  })();
  window.addEventListener('pagehide', () => { if (saveTimer) save(); });
  window.addEventListener('beforeprint', () => document.querySelectorAll('.ws textarea.ws-f').forEach((t) => { t.wsPrint.textContent = t.value; }));
})();
