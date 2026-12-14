let frenchLocalePromise;

export function preloadFrenchLocale() {
    if (!frenchLocalePromise) {
        frenchLocalePromise = import(
            /* webpackChunkName: "lang-fr.json" */
            '~/lang/locales/fr.json'
        ).catch(error => {
            frenchLocalePromise = null;
            throw error;
        });
    }

    return frenchLocalePromise;
}
