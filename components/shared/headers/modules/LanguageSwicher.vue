<template lang="html">
    <div class="ps-dropdown language">
        <client-only>
            <v-google-translate
                ref="googleTranslate"
                :default-language-code="currentLocale"
                :fetch-browser-language="false"
                :languages="languages"
                @select="handleSwitchLanguage"
            />
        </client-only>
    </div>
</template>

<script>
export default {
    name: 'LanguageSwicher',
    computed: {
        currentLocale() {
            return this.$i18n.locale;
        }
    },
    data() {
        return {
            languages: [
                {
                    id: 1,
                    code: 'en',
                    name: 'English',
                    cname: '英语',
                    ename: 'English'
                },
                {
                    id: 2,
                    code: 'fr',
                    name: 'Français',
                    cname: '法语',
                    ename: 'French'
                }
            ]
        };
    },
    watch: {
        '$route.fullPath'() {
            this.$nextTick(this.applyCurrentTranslation);
        }
    },
    mounted() {
        this.syncGoogleTranslateCookie(this.currentLocale);
    },
    methods: {
        handleSwitchLanguage(language) {
            const locale = language && language.code;
            if (locale !== this.currentLocale) {
                this.$router.push(this.switchLocalePath(locale));
            }
        },
        applyCurrentTranslation() {
            this.syncGoogleTranslateCookie(this.currentLocale);
            const translator = this.$refs.googleTranslate;
            if (
                translator &&
                typeof translator.translateHandler === 'function' &&
                typeof translator.doGTranslate === 'function'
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

<style lang="scss" scoped></style>
