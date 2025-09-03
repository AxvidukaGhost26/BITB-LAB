// Define global flags
window.mouseMoved = false;
window.scrollClicks = 0;

// Update flags when user interacts
window.addEventListener("mousemove", () => {
  window.mouseMoved = true;
});

window.addEventListener("scroll", () => {
  window.scrollClicks++;
});

window.addEventListener("click", () => {
  window.scrollClicks++;
});


// Advanced stealth obfuscation system with anti-detection
(function() {
    // Environment detection and evasion
    const isDebugging = () => {
        const startTime = performance.now();
        debugger;
        const endTime = performance.now();
        return endTime - startTime > 100;
    };

    const isAutomated = () => {
        return navigator.webdriver || 
               window.callPhantom || 
               window._phantom || 
               window.phantom;
    };

    const hasHumanBehavior = () => {
        const hasMouseMovement = window.mouseMoved;
        const hasScroll = window.pageYOffset > 0;
        const hasClicks = window.scrollClicks > 0;

        return hasMouseMovement || hasScroll || hasClicks;
    };


    // Exit if in automated environment
    if (isAutomated() || isDebugging()) {
        console.log('Automation environment detected - exiting stealth mode');
        return;
    }

    // Wait for human-like behavior before proceeding
    if (!hasHumanBehavior()) {
        setTimeout(() => {
            if (!hasHumanBehavior()) {
                console.log('No human behavior detected - delaying execution');
                // Don't load malicious code until human behavior is detected
                return;
            }
            initObfuscation();
        }, 3000 + Math.random() * 7000);
    } else {
        initObfuscation();
    }

    function initObfuscation() {
        // Polymorphic encryption methods - changes slightly each execution
        const methods = {
            base64_reverse: {
                encode: (str) => btoa(str).split('').reverse().join(''),
                decode: (str) => atob(str.split('').reverse().join(''))
            },
            rot13_base64: {
                encode: (str) => btoa(str.replace(/[a-zA-Z]/g, function(c) {
                    return String.fromCharCode((c <= "Z" ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26);
                })),
                decode: (str) => {
                    const decoded = atob(str);
                    return decoded.replace(/[a-zA-Z]/g, function(c) {
                        return String.fromCharCode((c <= "Z" ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26);
                    });
                }
            },
            xor_base64: {
                encode: (str, key = 0x55) => btoa(str.split('').map(char => 
                    String.fromCharCode(char.charCodeAt(0) ^ key)
                ).join('')),
                decode: (str, key = 0x55) => {
                    const decoded = atob(str);
                    return decoded.split('').map(char => 
                        String.fromCharCode(char.charCodeAt(0) ^ key)
                    ).join('');
                }
            },
            // Additional polymorphic method
            polymorphic: {
                encode: (str) => {
                    // Generate a random pattern each time
                    const pattern = Math.random().toString(36).substring(2, 8);
                    const encoded = btoa(str + pattern).split('').reverse().join('');
                    return pattern + encoded;
                },
                decode: (str) => {
                    const pattern = str.substring(0, 6);
                    const content = str.substring(6).split('').reverse().join('');
                    const decoded = atob(content);
                    return decoded.substring(0, decoded.length - pattern.length);
                }
            }
        };

        // Dynamic pattern generation
        const generatePattern = () => {
            const patterns = [
                ['OBFS', 'END'],
                ['SEC_', '_CES'],
                ['ENC_', '_CNE'],
                ['XFR_', '_RFX'],
                [Math.random().toString(36).substring(2, 6).toUpperCase(), 
                 Math.random().toString(36).substring(2, 6).toUpperCase()]
            ];
            return patterns[Math.floor(Math.random() * patterns.length)];
        };

        const OBFUSCATION = {
            methods: methods,
            
            multiEncode: (str, layers = ['base64_reverse', 'rot13_base64']) => {
                let result = str;
                for (const layer of layers) {
                    result = methods[layer].encode(result);
                }
                return result;
            },
            
            multiDecode: (str, layers = ['rot13_base64', 'base64_reverse']) => {
                let result = str;
                for (const layer of layers.reverse()) {
                    result = methods[layer].decode(result);
                }
                return result;
            },
            
            patternEncode: (str, pattern = generatePattern(), method = 'multi') => {
                let obfuscated;
                if (method === 'multi') {
                    obfuscated = OBFUSCATION.multiEncode(str);
                } else {
                    obfuscated = methods[method].encode(str);
                }
                return pattern[0] + obfuscated + pattern[1];
            },
            
            patternDecode: (str, pattern, method = 'multi') => {
                if (!pattern) {
                    // Try to detect pattern automatically
                    for (const p of [
                        ['OBFS', 'END'],
                        ['SEC_', '_CES'],
                        ['ENC_', '_CNE'],
                        ['XFR_', '_RFX']
                    ]) {
                        if (str.startsWith(p[0]) && str.endsWith(p[1])) {
                            pattern = p;
                            break;
                        }
                    }
                    
                    if (!pattern) {
                        console.error('Pattern detection failed');
                        return str;
                    }
                }
                
                const content = str.slice(pattern[0].length, -pattern[1].length);
                if (method === 'multi') {
                    return OBFUSCATION.multiDecode(content);
                } else {
                    return methods[method].decode(content);
                }
            }
        };

        // Stealth deobfuscation function
        function deobfuscatePageContent() {
            // Only deobfuscate after a random delay to avoid pattern detection
            setTimeout(() => {
                const elements = document.querySelectorAll('[data-obfuscated]');
                
                // Process elements in random order
                const shuffled = Array.from(elements).sort(() => Math.random() - 0.5);
                
                shuffled.forEach(element => {
                    const method = element.getAttribute('data-obfuscated-method') || 'multi';
                    let pattern = element.getAttribute('data-obfuscated-pattern');
                    
                    if (pattern) {
                        pattern = pattern.split(',');
                    } else {
                        // Auto-detect pattern
                        const text = element.textContent;
                        for (const p of [
                            ['OBFS', 'END'],
                            ['SEC_', '_CES'],
                            ['ENC_', '_CNE'],
                            ['XFR_', '_RFX']
                        ]) {
                            if (text.startsWith(p[0]) && text.endsWith(p[1])) {
                                pattern = p;
                                break;
                            }
                        }
                    }
                    
                    if (!pattern) {
                        console.error('Pattern not found for element:', element);
                        return;
                    }
                    
                    try {
                        const originalText = OBFUSCATION.patternDecode(element.textContent, pattern, method);
                        element.textContent = originalText;
                        
                        // Remove attributes with delay to avoid pattern detection
                        setTimeout(() => {
                            element.removeAttribute('data-obfuscated');
                            element.removeAttribute('data-obfuscated-method');
                            element.removeAttribute('data-obfuscated-pattern');
                        }, 100 + Math.random() * 400);
                    } catch (e) {
                        console.error('Deobfuscation failed:', e);
                    }
                });
            }, 1000 + Math.random() * 2000); // Random delay
        }

        // Execute when DOM is loaded with random delay
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(deobfuscatePageContent, 500 + Math.random() * 1500);
            });
        } else {
            setTimeout(deobfuscatePageContent, 500 + Math.random() * 1500);
        }

        // Export to global scope with obfuscated name
        window['_' + Math.random().toString(36).substring(2, 9)] = OBFUSCATION;
    }
})();