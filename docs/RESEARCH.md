# Research file: content edition

Collected 2026-11-26. Every number on the site comes from this file. Numbers in [brackets] are source ids used on the page.

## Sources
1. Meta newsroom, "Meta Ray-Ban Display: AI Glasses With an EMG Wristband", 17 Sep 2025 (updated 30 Sep 2025). https://about.fb.com/news/2025/09/meta-ray-ban-display-ai-glasses-emg-wristband/
2. Meta, "EMG Wristbands and Technology". https://www.meta.com/emerging-tech/emg-wearable-technology/
3. Kaifosh, Reardon and CTRL-labs at Reality Labs, "A generic non-invasive neuromotor interface for human-computer interaction", Nature 645, 702 to 711 (2025). https://pmc.ncbi.nlm.nih.gov/articles/PMC12443603/ (CC BY-NC-ND 4.0: paraphrased, no figures reused)
4. facebookresearch/generic-neuromotor-interface (code and data). https://github.com/facebookresearch/generic-neuromotor-interface
5. Meta Store, Meta Neural Band product page. https://www.meta.com/ai-glasses/accessories/neural-band/
6. TechInsights, "Meta Ray-Ban Display Teardown Reveals More Than Meets the Eye". https://www.techinsights.com/blog/meta-ray-ban-display-teardown-reveals-more-meets-eye
7. GSMArena, "Meta unveils Ray-Ban Display and Ray-Ban Meta (Gen 2)". https://m.gsmarena.com/meta_rayban_display_and_rayban_meta_gen_2_smart_glasses_debut-news-69560.php
8. Engadget, "Meta has delayed the international rollout of its display glasses" (Jan 2026). https://www.engadget.com/social-media/meta-has-delayed-the-international-rollout-of-its-display-glasses-120056833.html
9. GamesBeat, "Meta reports $19.2 billion in losses for its Reality Labs division in 2025". https://gamesbeat.com/meta-reports-19-2-billion-in-losses-for-its-reality-labs-metaverse-division-in-2025/
10. Road to VR, "Meta Sold Over 7 Million Smart Glasses Last Year". https://roadtovr.com/meta-ray-ban-smart-glasses-sales-tripled-2025/
11. IDC, "XR market grew 44.4% in 2025 as smart glasses redefine the category" (Mar 2026). https://www.idc.com/resource-center/press-releases/xr-market-grew-44-4-in-2025-as-smart-glasses-redefine-the-category/
12. IDC blog, "Smart glasses surge: the XR market is rewriting its own rules" (Jun 2026). https://www.idc.com/resource-center/blog/smart-glasses-surge-the-xr-market-is-rewriting-its-own-rules/
13. TechCrunch, "Facebook buys startup building neural monitoring armband" (23 Sep 2019). https://techcrunch.com/2019/09/23/facebook-buys-startup-building-neural-monitoring-armband
14. SiliconANGLE, "FB buys brain-reading neural interface startup CTRL-labs for $500M to $1B" (reported via Bloomberg). https://siliconangle.com/2019/09/23/fb-buys-brain-reading-neural-interface-startup-ctrl-labs-500m-1b/
15. Carnegie Mellon University, "CMU, Meta seek to make computer-based tasks accessible with wristband technology" (Jul 2024). https://engineering.cmu.edu/news-events/news/2024/07/09-wearable-sensing-tech.html
16. C. J. De Luca, "Surface Electromyography: Detection and Recording", DelSys, 2002. https://www.delsys.com/downloads/TUTORIAL/semg-detection-and-recording.pdf
17. C. J. De Luca et al., "Filtering the surface EMG signal: Movement artifact and baseline noise contamination", J. Biomechanics, 2010. https://www.bu.edu/nmrc/files/2010/06/103.pdf
18. StatPearls, "Anatomy, Shoulder and Upper Limb, Hand Flexor Digitorum Profundus Muscle". https://www.ncbi.nlm.nih.gov/books/NBK539723/
19. KFF Health News, "States pass privacy laws to protect brain data collected by devices" (Jul 2025). https://kffhealthnews.org/news/article/colorado-california-montana-states-neural-data-privacy-laws-neurorights/
20. Future of Privacy Forum, "The neural data Goldilocks problem". https://fpf.org/blog/the-neural-data-goldilocks-problem-defining-neural-data-in-u-s-state-privacy-laws/
21. heise online on the waveguide bottleneck (Jan 2026). https://heise.de/-11131529

## The problem
- Glasses have no keyboard, mouse or touchscreen. Keyboards, mice and touchscreens are limiting on the go; camera and inertial gesture systems only work when movement is unobscured [3].
- Invasive brain interfaces need surgery; EEG has low signal to noise and long setup [3].
- The band replaces touchscreens, buttons and dials, so you do not touch the glasses or take out a phone [1]. Works when hands are out of the camera's view and in low light [2]. Accelerometers cannot pick up tapping and typing; EMG can [2].
- History: CTRL-labs bought 23 Sep 2019, price undisclosed, reported $500M to $1B [13][14]. Orion AR prototype used a surface EMG band [1]. Nature paper Jul 2025 [3]. Display + band on sale 30 Sep 2025 [1]. International launch paused Jan 2026 [8].

## The product
- $799 including band, US, 30 Sep 2025, limited retailers, demo appointment [1][2]. Replacement band $199 [5].
- Display: full colour, 600 x 600, right lens, 20 degree field of view, up to 5,000 nits, 90 Hz [7]. Glasses about 69 g [7]. 6 h mixed use, 30 h with case [1].
- Band: up to 18 h, IPX7, Vectran [1]; three sizes; compute module 25.9 x 35 x 14.3 mm; haptic feedback [5]. Trained on data from nearly 200,000 research participants [1].
- Gestures: pinch, thumb swipe, pinch plus wrist rotation for volume, tap, scroll; handwriting announced for later [1][2][5].
- Features: Meta AI with visuals, messaging, video calls, camera preview and zoom, walking navigation (beta), live captions and translation, music [1].
- Privacy: decoding processed locally on device [2].

## The science
- sEMG amplitude 0 to 10 mV peak to peak (0 to 1.5 mV rms); usable energy 0 to 500 Hz, dominant 50 to 150 Hz [16].
- 20 Hz high-pass, 12 dB/octave recommended against movement artifact [17].
- Finger flexors and extensors sit in the forearm; their tendons cross the wrist [18].
- Research band: 48 electrodes, 16 bipolar channels, 2 kHz, 2.46 uV rms noise, 20 mm pair spacing, no gel [3].
- MUAP: sEMG is the sum of motor unit action potentials; the band can pick out single putative MUAPs [3].

## Machine learning [3]
- Tasks: wrist cursor, nine discrete gestures, handwriting.
- Closed loop medians: 0.66 targets/s, 0.88 gestures/s, 20.9 words per minute. Pen-less handwriting baseline about 21 wpm (n = 75).
- Over 90% offline accuracy on held-out people for handwriting and gestures.
- Participants: 162 (wrist) to 6,627 (handwriting).
- Models: wrist MPF + LSTM; gestures conv + LSTM; handwriting MPF + conformer.
- Error falls as a power law with more people and bigger models.
- Personalization: up to 16% better handwriting with a person's own data.

## Money
- Reality Labs operating loss: 2020 6.62, 2021 10.19, 2022 13.71, 2023 16.12, 2024 17.72, 2025 19.19 ($bn) [9]. 2025 revenue about $2.21bn [9].
- BOM shares (TechInsights estimate): display related 50.8%, Qualcomm 15.7%, Neural Band 7.2% [6].
- Demand higher than planned, international pause, waitlists [8]. Waveguide (Schott) suspected bottleneck [21].
- EssilorLuxottica: over 7 million smart glasses in 2025, capacity 10 million a year by end 2026 [10].
- Smart glasses about 14.8 million units 2025; Meta 72.2% of XR; display glasses 3 million (2026) to 12.2 million (2030) forecast [11][12].

## Privacy law
- Colorado (Aug 2024), California (Jan 2025), Montana (Oct 2025), Connecticut (Jul 2026) protect neural data [19].
- California's definition covers the central or peripheral nervous system, so signals like EMG may fall inside it [20].
