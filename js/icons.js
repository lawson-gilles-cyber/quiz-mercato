/* =====================================================================
 * Ultimate Squad — bibliothèque d'icônes SVG (style épuré, monochrome)
 * ---------------------------------------------------------------------
 * Remplace les emojis système (rendu incohérent selon l'appareil) par un
 * jeu d'icônes vectorielles homogènes. Les icônes héritent de la couleur
 * du texte (currentColor) et s'adaptent au thème clair/sombre.
 *
 * Usage :  ic('trophy')            -> SVG 1em, couleur courante
 *          ic('trophy', 20)        -> taille 20px
 *          ic('fire', 18, '#ff8a3d')-> taille + couleur forcée
 * ===================================================================== */
(function(global){
  // Chaque icône = le contenu interne d'un <svg> viewBox 0 0 24 24,
  // stroke currentColor, pas de remplissage (sauf exceptions).
  const P = {
    trophy:    '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    medal:     '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>',
    fire:      '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    check:     '<path d="M20 6 9 17l-5-5"/>',
    checkCircle:'<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
    coins:     '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    trending:  '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    trendDown: '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
    warning:   '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    lock:      '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    target:    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    bell:      '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    swords:    '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
    star:      '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    scroll:    '<path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
    refresh:   '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    bolt:      '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    crystal:   '<path d="M5 3h14l2 7-9 11L3 10z"/><path d="M3 10h18"/><path d="m9 3 3 7 3-7"/><path d="m12 10-3 11"/><path d="m12 10 3 11"/>',
    party:     '<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L12 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11v0c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98v0C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',
    scales:    '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    search:    '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    store:     '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>',
    gem:       '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    users:     '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    userPlus:  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>',
    chart:     '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    chairFree: '<path d="M3 20v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M5 12V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"/><path d="M4 20h16"/>',
    flag:      '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    cash:      '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
    chat:      '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    cap:       '<path d="M18 10a4 4 0 0 0-4-4H9.5a5.5 5.5 0 0 0 0 11H14a4 4 0 0 0 4-4"/><path d="M6 10v8a2 2 0 0 0 2 2h8"/>',
    crystalBall:'<circle cx="12" cy="11" r="8"/><path d="M12 3a8 8 0 0 0-5.66 13.66"/><path d="M5 21h14"/><path d="M8 21a4 4 0 0 1 8 0"/>',
    calendar:  '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    plusNew:   '<path d="M5 12h14"/><path d="M12 5v14"/>',
    trash:     '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    wrench:    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    compass:   '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>',
    help:      '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    ball:      '<circle cx="12" cy="12" r="10"/><path d="m12 7 2.5 1.8-1 3h-3l-1-3z"/><path d="M12 7V2.5M8.5 11.8 4.5 10M15.5 11.8l4-1.8M10 14.8 7.5 19M14 14.8l2.5 4.2"/>',
    camera:    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    dice:      '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 8h.01M16 8h.01M8 16h.01M16 16h.01M12 12h.01"/>',
    sliders:   '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    image:     '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    point:     '<path d="M8 13v-1a4 4 0 0 1 8 0v1"/><path d="M12 12v6"/><path d="M9 18h6"/>',   /* placeholder generic */
    thumbUp:   '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
    eye:       '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    mic:       '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    dot:       '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',
    scale:     '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    banknote:  '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    soccer:    '<circle cx="12" cy="12" r="10"/><path d="M12 7.5l4.33 3.15-1.65 5.1h-5.36l-1.65-5.1z"/><path d="M12 2v5.5M4.5 10.6l3.9 2.9M19.5 10.6l-3.9 2.9M7.3 20.3l1.7-4.6M16.7 20.3l-1.7-4.6"/>',
    userSearch:'<circle cx="10" cy="8" r="4"/><path d="M3.5 20a7 7 0 0 1 10.5-5.8"/><circle cx="17" cy="16" r="3"/><path d="m21 20-1.9-1.9"/>',
    magnet:    '<path d="m6 15-4-4 6-6 4 4"/><path d="m18 9 4 4-6 6-4-4"/><path d="m6 15 4 4"/><path d="m14 5 4 4"/><path d="M5 20 2 23M22 2l-3 3M8 17l-2 2"/>',
    repeat:    '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    tag:        '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.5" fill="currentColor"/>',
    flame:      '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    trendingUp: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    trendingDown:'<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
    zap:        '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    heart:      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/>',
    clock:      '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    share:      '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>',
    edit:       '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    ban:        '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    gear:       '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    pin:        '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    unlock:     '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    inbox:      '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    clipboardCheck:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    puzzle:     '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 19.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L4.61 19.39a1 1 0 0 1 .474-1.68 2.5 2.5 0 1 0-3.015-3.014 1 1 0 0 1-1.68-.474L.708 12.54a2.414 2.414 0 0 1 0-3.414"/>',
    shirt:      '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    shield:     '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    glove:      '<path d="M8 3v8M12 3v8M16 3v7"/><path d="M4 11h14a2 2 0 0 1 2 2v2a7 7 0 0 1-7 7H9a5 5 0 0 1-5-5z"/>',
    chair:      '<path d="M5 3v18M19 3v18M5 11h14M5 21h2M17 21h2M7 3h10"/>',
    briefcase:  '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    rocket:     '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    link:       '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    medalRank:  '<circle cx="12" cy="8" r="6"/><path d="M8.21 13.89 7 22l5-3 5 3-1.21-8.11"/>',
    sparkles:   '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/>',
    hourglass:  '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    ticket:     '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    eyeOff:     '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    x:          '<path d="M18 6 6 18M6 6l12 12"/>',
    mail:       '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    book:       '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
    gift:       '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    home:       '<path d="M3 9.5 12 2l9 7.5"/><path d="M5 9v11a1 1 0 0 0 1 1h3v-7h6v7h3a1 1 0 0 0 1-1V9"/>',
    robot:      '<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M12 2v4M8 2v2M16 2v2"/><circle cx="9" cy="13" r="1" fill="currentColor"/><circle cx="15" cy="13" r="1" fill="currentColor"/><path d="M9 17h6M2 13v2M22 13v2"/>',
    bulb:       '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
    calc:       '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2"/>',
    crown:      '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
    ninja:      '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M5 9h5l-1.5 2.5M19 9h-5l1.5 2.5" fill="currentColor" stroke="none"/>',
    flag2:      '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    save:       '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7"/>',
    mask:       '<path d="M18 11c0 4-3 8-6 8s-6-4-6-8a6 6 0 0 1 12 0Z"/><path d="M8.5 10h.01M15.5 10h.01"/>',
    chain:      '<path d="M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8"/>',
    blood:      '<path d="M12 2s6 7.6 6 12a6 6 0 0 1-12 0c0-4.4 6-12 6-12Z"/>',
    tree:       '<path d="M12 2 6.5 9h3L5 15h4l-4 5h14l-4-5h4l-4.5-6h3z"/><path d="M10 20v2h4v-2"/>',
    gift:       '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/><path d="M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5zM12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5z"/>',
    snow:       '<path d="M12 2v20M4.2 7l15.6 10M19.8 7 4.2 17M12 5l-2.5 2M12 5l2.5 2M12 19l-2.5-2M12 19l2.5-2M4.2 7l.3 3.2M4.2 7 7 6.7M19.8 17l-.3-3.2M19.8 17 17 17.3M19.8 7l-2.8-.3M19.8 7l-.3 3.2M4.2 17l2.8.3M4.2 17l.3-3.2"/>',
    bell:       '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  };
  function ic(name, size, color){
    const body = P[name];
    if(!body) return '';  // nom inconnu -> rien (ne casse pas l'affichage)
    const s = size ? (typeof size==='number'? size+'px' : size) : '1em';
    const col = color ? `color:${color};` : '';
    return `<svg class="us-ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" `
      + `stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" `
      + `style="display:inline-block;vertical-align:-0.15em;${col}" aria-hidden="true">${body}</svg>`;
  }
  // ===================================================================
  //  Conversion automatique emoji -> icône maison (style menu)
  //  Remplace les emojis des nœuds texte par les SVG ci-dessus, pour un
  //  rendu homogène sur tous les appareils. Idempotent et sûr : ne touche
  //  ni aux <input>, <textarea>, <select>, <option>, ni au code/script.
  // ===================================================================
  const EMOJI_MAP = {
    '🎯':'target','🏹':'swords','🎁':'gift','🪙':'coins','🏆':'trophy',
    '🛡️':'shield','🛡':'shield','⚽':'soccer','🎟️':'ticket','🎟':'ticket',
    '⚠️':'warning','⚠':'warning','✅':'check','✔️':'check','☑️':'check',
    '💪':'bolt','⏱️':'clock','⏱':'clock','⏳':'hourglass','⌛':'hourglass',
    '📊':'chart','📈':'trending','📉':'trendDown','💰':'coins','🏦':'banknote',
    '🃏':'dice','🎲':'dice','⛪':'scales','📥':'inbox','📤':'share',
    '⚔️':'swords','⚔':'swords','🔔':'bell','🔒':'lock','🔓':'unlock',
    '🥇':'medal','🥈':'medal','🥉':'medal','🏅':'medal','🎖️':'medal',
    '📣':'megaphone','📢':'megaphone','🔥':'flame','⭐':'star','🌟':'star',
    '✨':'sparkles','🎉':'party','🎊':'party','💡':'bulb','📝':'edit',
    '🗑️':'trash','🔗':'link','👥':'users','👤':'users','🤝':'handshake',
    '🧮':'calc','🛒':'store','🏷️':'tag','🏷':'tag','❤️':'heart','♥️':'heart',
    '🔎':'search','🔍':'search','📅':'calendar','📆':'calendar','🖼️':'image',
    '📷':'camera','📸':'camera','💬':'chat','📧':'mail','✉️':'mail','📩':'mail',
    '🚀':'rocket','🤖':'robot','👕':'shirt','🧤':'glove','⚙️':'gear','🔧':'wrench',
    '📌':'pin','📖':'book','📚':'book','🔄':'refresh','♻️':'refresh','🧭':'compass',
    '❓':'help','❔':'help','ℹ️':'help','👁️':'eye','🎤':'mic','💎':'gem',
    '🏠':'home','🚫':'ban','❌':'x','✖️':'x','⚡':'bolt','🎫':'ticket',
    '👑':'crown','📋':'clipboard','🥷':'ninja','🏁':'flag2','🪑':'chair',
    '🎄':'tree','🌲':'tree','❄️':'snow','❄':'snow','☃️':'snow','⛄':'snow',
    '🩸':'blood','💾':'save','🎭':'mask','⛓️':'chain','⛓':'chain',
    '🔴':'dot','📜':'scroll','🎽':'shirt'
  };
  // Regex de tous les emojis mappés (triés par longueur pour matcher les séquences VS16 d'abord)
  const EMOJI_KEYS = Object.keys(EMOJI_MAP).sort((a,b)=>b.length-a.length);
  const EMOJI_RE = new RegExp('(' + EMOJI_KEYS.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|') + ')','g');
  const SKIP_TAGS = new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','SELECT','OPTION','CODE','PRE','SVG','NOSCRIPT']);

  function emojifyNode(textNode){
    const t = textNode.nodeValue;
    if(!t || !EMOJI_RE.test(t)) return;
    EMOJI_RE.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m;
    while((m = EMOJI_RE.exec(t))){
      if(m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      const span = document.createElement('span');
      span.innerHTML = ic(EMOJI_MAP[m[0]], 16);
      span.setAttribute('data-emoji-ic','');
      span.setAttribute('data-no-emojify','');   // empêche l'observer de re-scanner ce SVG
      frag.appendChild(span);
      last = m.index + m[0].length;
    }
    if(last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    textNode.parentNode.replaceChild(frag, textNode);
  }

  function emojifyIcons(root){
    root = root || document.body;
    if(!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node){
        if(!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        let p = node.parentNode;
        while(p && p.nodeType===1){
          if(SKIP_TAGS.has(p.tagName) || p.hasAttribute('data-no-emojify')) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return EMOJI_RE.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    let n; while((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(emojifyNode);
  }

  // Observe le DOM : convertit les emojis des contenus injectés dynamiquement.
  // IMPORTANT : on DÉCONNECTE l'observer pendant la conversion, sinon chaque SVG
  // inséré déclenche une nouvelle mutation → re-scan → cascade quadratique
  // (gel de plusieurs minutes sur un écran chargé en emojis). On regroupe aussi
  // les mutations dans un microtask pour ne scanner qu'une fois par salve.
  let _obs = null;
  let _pending = [];        // nœuds ajoutés à traiter (pas tout le body !)
  let _scanQueued = false;
  function flushEmoji(){
    _scanQueued = false;
    const batch = _pending; _pending = [];
    if(!batch.length) return;
    if(_obs) _obs.disconnect();              // on ne réveille pas l'observer sur nos propres SVG
    try {
      for(const node of batch){
        if(!node || !node.isConnected) continue;
        if(node.nodeType===3) emojifyNode(node);
        else if(node.nodeType===1){
          // ignore nos propres SVG/spans déjà convertis
          if(node.hasAttribute && (node.hasAttribute('data-no-emojify') || node.hasAttribute('data-emoji-ic'))) continue;
          emojifyIcons(node);
        }
      }
    } catch(e){}
    if(_obs && document.body) _obs.observe(document.body, { childList:true, subtree:true });
  }
  function startEmojiObserver(){
    if(!document.body) { document.addEventListener('DOMContentLoaded', startEmojiObserver); return; }
    emojifyIcons(document.body);
    _obs = new MutationObserver(muts=>{
      for(const mu of muts){
        if(mu.addedNodes) mu.addedNodes.forEach(n=>_pending.push(n));
      }
      if(_scanQueued) return;
      _scanQueued = true;
      Promise.resolve().then(flushEmoji);   // une passe par salve, sur les NOUVEAUX nœuds seulement
    });
    _obs.observe(document.body, { childList:true, subtree:true });
  }

  // Expose en global + helper window.ic
  global.USIcons = { ic, has:(n)=>!!P[n], emojify:emojifyIcons, startEmojiObserver };
  global.ic = ic;
  // Démarrage auto (après chargement du DOM)
  if(typeof window!=='undefined'){
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', startEmojiObserver);
    else startEmojiObserver();
  }
})(typeof window!=='undefined'?window:this);
