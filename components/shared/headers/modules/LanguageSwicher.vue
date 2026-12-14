<template lang="html">
    <div class="language-switcher">
        <v-menu offset-y>
            <template v-slot:activator="{ on, attrs }">
                <v-btn
                    class="language-switcher__button"
                    text
                    v-bind="attrs"
                    v-on="on"
                >
                    <img
                        class="language-switcher__flag"
                        :src="selectedLocale.image"
                        :alt="selectedLocale.text"
                    />
                    <span>{{ selectedLocale.text }}</span>
                    <v-icon small>mdi-chevron-down</v-icon>
                </v-btn>
            </template>

            <v-list dense>
                <v-list-item
                    v-for="language in languages"
                    :key="language.id"
                    :disabled="language.code === currentLocale"
                    @click="selectLocale(language.code)"
                >
                    <v-list-item-title class="language-switcher__option">
                        <img
                            class="language-switcher__flag"
                            :src="language.image"
                            :alt="language.text"
                        />
                        <span>{{ language.text }}</span>
                    </v-list-item-title>
                </v-list-item>
            </v-list>
        </v-menu>

        <div class="language-switcher__translator" aria-hidden="true">
            <client-only>
                <v-google-translate
                    ref="googleTranslate"
                    :default-language-code="currentLocale"
                    :fetch-browser-language="false"
                    :languages="translatorLanguages"
                    @select="handleSwitchLanguage"
                />
            </client-only>
        </div>
    </div>
</template>

<script>
import { preloadFrenchLocale } from '../../../../utils/preloadFrenchLocale';

export default {
    name: 'LanguageSwicher',
    computed: {
        currentLocale() {
            return this.$i18n.locale;
        },
        selectedLocale() {
            return (
                this.languages.find(item => item.code === this.currentLocale) ||
                this.languages[0]
            );
        }
    },
    data() {
        return {
            languages: [
                {
                    id: 1,
                    code: 'en',
                    image: '/img/flag/en.png',
                    text: 'English'
                },
                {
                    id: 2,
                    code: 'fr',
                    image: '/img/flag/fr.png',
                    text: 'Français'
                }
            ],
            translatorLanguages: [
                {
                    code: 'en',
                    name: 'English',
                    cname: '英语',
                    ename: 'English'
                },
                {
                    code: 'fr',
                    name: 'Français',
                    cname: '法语',
                    ename: 'French'
                }
            ]
        };
    },
    watch: {
        '$route.path'() {
            this.$nextTick(this.applyCurrentTranslation);
        }
    },
    mounted() {
        this.syncGoogleTranslateCookie(this.currentLocale);
        this.scheduleFrenchLocalePreload();
    },
    methods: {
        scheduleFrenchLocalePreload() {
            if (this.currentLocale !== 'en') {
                return;
            }

            const preload = () => preloadFrenchLocale().catch(() => {});
            if (typeof window.requestIdleCallback === 'function') {
                window.requestIdleCallback(preload, { timeout: 2000 });
            } else {
                window.setTimeout(preload, 1000);
            }
        },
        selectLocale(locale) {
            if (locale === this.currentLocale) {
                return;
            }
            this.handleSwitchLanguage({ code: locale });
        },
        handleSwitchLanguage(language) {
            const locale = language && language.code;
            if (locale && locale !== this.currentLocale) {
                const path = this.switchLocalePath(locale);
                if (path) {
                    this.syncGoogleTranslateCookie(locale);
                    this.$router.push(path);
                }
            }
        },
        applyCurrentTranslation() {
            this.syncGoogleTranslateCookie(this.currentLocale);
            const translator = this.$refs.googleTranslate;
            if (
                translator &&
                typeof translator.translateHandler === 'function' &&
                typeof translator.doGTranslate === 'function' &&
                document.querySelector('.goog-te-combo') &&
                document.querySelector('.goog-te-combo').options.length
            ) {
                translator.translateHandler(this.currentLocale);
            }
        },
        syncGoogleTranslateCookie(locale) {
            if (typeof document !== 'undefined' && locale) {
                document.cookie = `googtrans=/en/${locale};path=/`;
            }
        }
    }
};
</script>

<style lang="scss" scoped>
.language-switcher {
    display: inline-flex;
    align-items: center;
}

.language-switcher__button {
    min-width: 0 !important;
    height: 36px !important;
    padding: 0 8px !important;
    color: inherit !important;
    letter-spacing: normal !important;
    text-transform: none !important;
}

.language-switcher__flag {
    display: inline-block;
    width: 18px;
    height: 14px;
    margin-right: 7px;
    object-fit: cover;
    vertical-align: middle;
}

.language-switcher__option {
    display: flex;
    align-items: center;
}

.language-switcher__translator {
    position: fixed !important;
    top: 0 !important;
    left: -10000px !important;
    width: 1px !important;
    height: 1px !important;
    overflow: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}
</style>
