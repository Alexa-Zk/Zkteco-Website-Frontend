<template lang="html">
    <div class="ps-panel--sidebar" id="panel-search">
        <div class="ps-panel__header">
            <h3>Search</h3>
            <a
                href="#"
                class="ps-panel__close"
                @click.prevent="handleClosePanel"
            >
                <i class="icon icon-cross"></i>
            </a>
        </div>
        <div class="navigation__content">
            <div class="ps-panel__search-results">
                <div class="ps-form--search-mobile">
                    <div class="form-group--nest">
                        <input
                            class="form-control"
                            type="text"
                            placeholder="Search something..."
                            v-model="searchText"
                            v-on:keyup.enter="submitQuery"
                        />
                        <button>
                            <i class="icon-magnifier" @click.prevent="submitQuery"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'PanelSearch',
    data () {
        return {
            searchText: ''
        }
    },
    methods: {
        handleClosePanel() {
            this.$store.commit('app/setCurrentDrawerContent', null);
            this.$store.commit('app/setAppDrawer', false);
        },
        submitQuery () {
            if (this.searchText !== null || this.searchText !== '') {
                this.$router.push(this.localePath(`/website/search?keyword=${this.searchText}`));
            }
        }
    }
};
</script>

<style lang="scss" scoped>
#panel-search {
    .navigation__content {
        padding: 10px;
    }
}
.ps-form--search-mobile {
    input {
        height: 40px;
        background-color: #ffffff;
        border: 1px solid #ddd;
        border-radius: 0;
    }

    button {
        min-width: 40px;
        height: 40px;
        background-color: #000;
        border: none;

        i {
            color: #ffffff;
        }
    }
}
</style>
