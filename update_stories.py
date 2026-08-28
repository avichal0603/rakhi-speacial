import re

# 1. Update index.html
with open('index.html', 'r') as f:
    html = f.read()

stories_html = """    <!-- STORIES SECTION -->
    <section class="stories" id="stories" data-bg-color="#1a0a0a">
        <!-- Sticky Navigation -->
        <div class="stories__counter">
            <span class="stories__current">01</span>
            <span class="stories__separator">/</span>
            <span class="stories__total">06</span>
        </div>
        
        <div class="stories__nav">
            <div class="stories__nav-line"></div>
            <button class="stories__nav-dot active" aria-label="Story 1"></button>
            <button class="stories__nav-dot" aria-label="Story 2"></button>
            <button class="stories__nav-dot" aria-label="Story 3"></button>
            <button class="stories__nav-dot" aria-label="Story 4"></button>
            <button class="stories__nav-dot" aria-label="Story 5"></button>
            <button class="stories__nav-dot" aria-label="Story 6"></button>
        </div>

        <div class="stories__pin-container">
            <div class="stories__track">
                
                <!-- Slide 0: Header -->
                <div class="stories__header slide-panel">
                    <h2 class="stories__title" data-parallax="0.2">Moments & Memories</h2>
                    <p class="stories__subtitle" data-parallax="0.1">Six small stories that mean everything.</p>
                </div>

                <!-- Story 1: Driving -->
                <article class="story-card slide-panel">
                    <div class="story-card__inner">
                        <div class="story-card__media">
                            <div class="story-card__image-wrapper" data-reveal="circle">
                                <img loading="lazy" src="assets/images/akriti-1.jpg" alt="Driving" class="story-card__image">
                            </div>
                            <span class="story-card__number">01</span>
                        </div>
                        <div class="story-card__content">
                            <span class="story-card__emoji">🏎️</span>
                            <h3 class="story-card__title">The Expressway & The Wedding</h3>
                            <div class="story-card__text">
                                <p>I still remember teaching you how to drive. You were the only one who trusted me enough when we hit <span class="highlight" id="speed-counter">0</span> km/h on the expressway in my very first month of driving.</p>
                                <p>But the ultimate plot twist? On your wedding day, when I asked for your car keys, you straight up refused.</p>
                                <p><em>"He drives rash and is a total noob, he doesn't have practice,"</em> you said. The betrayal! 😂 But honestly, that's just classic you.</p>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- Story 2: Hello World -->
                <article class="story-card slide-panel">
                    <div class="story-card__inner">
                        <div class="story-card__media">
                            <div class="story-card__image-wrapper" data-reveal="left-wipe">
                                <img loading="lazy" src="assets/images/akriti-2.jpg" alt="Coding" class="story-card__image">
                            </div>
                            <span class="story-card__number">02</span>
                        </div>
                        <div class="story-card__content">
                            <span class="story-card__emoji">💻</span>
                            <h3 class="story-card__title">My First Hello World</h3>
                            <div class="story-card__text">
                                <p>Before I knew what an SDE even meant, you were the one who sat me down and taught me how to write my very first C language program.</p>
                                <p>You literally sparked the engineering journey for me. From that first <code>printf("Hello World");</code> to building full websites, it all started with your patience.</p>
                                <p>You set the bar high working at a prestigious company, and you're still my biggest tech inspiration.</p>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- Story 3: Engineering Math -->
                <article class="story-card slide-panel">
                    <div class="story-card__inner">
                        <div class="story-card__media">
                            <div class="story-card__image-wrapper" data-reveal="diamond">
                                <img loading="lazy" src="assets/images/together-2.jpg" alt="Math" class="story-card__image">
                            </div>
                            <span class="story-card__number">03</span>
                        </div>
                        <div class="story-card__content">
                            <span class="story-card__emoji">📐</span>
                            <h3 class="story-card__title">The Math Savior</h3>
                            <div class="story-card__text">
                                <p>First year engineering mathematics was an absolute nightmare for me. Matrices, calculus, equations that looked like alien text.</p>
                                <p>But you were there. You sat with me, explained the complex theorems, and made sure I actually passed that exam.</p>
                                <p>Without you, I'm pretty sure I'd still be stuck trying to figure out double integration!</p>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- Story 4: The Heist -->
                <article class="story-card slide-panel">
                    <div class="story-card__inner">
                        <div class="story-card__media">
                            <div class="story-card__image-wrapper" data-reveal="top-curtain">
                                <img loading="lazy" src="assets/images/together-3.jpg" alt="Physics Exam" class="story-card__image">
                            </div>
                            <span class="story-card__number">04</span>
                        </div>
                        <div class="story-card__content">
                            <span class="story-card__emoji">🕵️‍♂️</span>
                            <h3 class="story-card__title">The Great Physics Heist</h3>
                            <div class="story-card__text">
                                <p>This is legendary. During my physics exam, you literally pulled up right in front of my college like a getaway driver.</p>
                                <p>You picked me up, we drove to a secret spot, and you helped me cheat and write the answers so I could submit it online on time.</p>
                                <p>Partner in crime? More like the mastermind. I still can't believe we pulled that off.</p>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- Story 5: The Spoiling -->
                <article class="story-card slide-panel">
                    <div class="story-card__inner">
                        <div class="story-card__media">
                            <div class="story-card__image-wrapper" data-reveal="zoom">
                                <img loading="lazy" src="assets/images/together-1.jpg" alt="Gifts" class="story-card__image">
                            </div>
                            <span class="story-card__number">05</span>
                        </div>
                        <div class="story-card__content">
                            <span class="story-card__emoji">🎁</span>
                            <h3 class="story-card__title">The Official Sponsor</h3>
                            <div class="story-card__text">
                                <p>Football gear from Decathlon? Done. Cool sports clothes? Done. Fixing my broken OnePlus phone? Handled.</p>
                                <p>That premium MacBook hub (Type-C to HDMI/SD/USB) you got me? I use it literally every single day.</p>
                                <p>You never hesitate to spoil me. You're basically the official sponsor of my life, and I appreciate it more than I say.</p>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- Story 6: The Car Delivery -->
                <article class="story-card slide-panel">
                    <div class="story-card__inner">
                        <div class="story-card__media">
                            <div class="story-card__image-wrapper" data-reveal="diagonal">
                                <img loading="lazy" src="assets/images/akriti-1.jpg" alt="Car" class="story-card__image">
                            </div>
                            <span class="story-card__number">06</span>
                        </div>
                        <div class="story-card__content">
                            <span class="story-card__emoji">✨</span>
                            <h3 class="story-card__title">The First Car</h3>
                            <div class="story-card__text">
                                <p>Taking me along for your first car delivery was such a special moment. Seeing you achieve your dreams, step by step, makes me incredibly proud.</p>
                                <p>We fight a lot, we tease each other constantly, but honestly? It just feels really nice to be around you.</p>
                                <p>You're not just my sister, you're my mentor and my best friend.</p>
                            </div>
                        </div>
                    </div>
                </article>
                
            </div>
        </div>
    </section>"""

new_html = re.sub(r'    <!-- STORIES SECTION -->.*?    </section>', stories_html, html, flags=re.DOTALL)
with open('index.html', 'w') as f:
    f.write(new_html)

print("Updated HTML")
