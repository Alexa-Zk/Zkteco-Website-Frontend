<template>
    <li class=" menu-item-has-children has-mega-menu">
        <nuxt-link :to="localePath('/armatura')">
            Armatura
        </nuxt-link>
        <div class="mega-menu">
            <div
                v-for="item in getArmatura"
                class="mega-menu__column"
                :key="item.id"
            >
                <h4>
                    <nuxt-link :to="localePath(`/sub-categories/${item.slug}/`)">
                        {{ item.name }}
                    </nuxt-link>
                </h4>

                <!--ul class="mega-menu__list">
                    <li
                        v-for="subItem in item.product_sub_categories"
                        :key="subItem.id"
                    >
                        <nuxt-link :to="localePath(`/sub-categories/${subItem.slug}`)">
                            {{ subItem.name }}
                        </nuxt-link>
                    </li>
                </ul -->
            </div>
        </div>
    </li>
</template>

<script>
import { mapState } from 'vuex';

export default {
    name: 'MenuArmatura',
    data() {
        return {
            armatura: []
        };
    },
    computed: {
        ...mapState({
            categoryAndSubCategories: state =>
                state.website.categoryAndSubCategories,

            getArmatura(state) {
                const armature = state.website.categoryAndSubCategories;

                return armature != undefined
                    ? armature.find(e => e.slug === 'armatura')
                          .product_sub_categories
                    : [];
            }
        })
    },
    async mounted() {
        this.armatura = await this.$store.dispatch(
            'website/getCategoryAndSubCategories'
        );
    }
};
</script>

<style lang="scss" scoped>
.menu-item-has-children {
    a {
        color: white;
        &:hover {
            color: #78bc27;
        }
    }

    .mega-menu {
        border: none;
        background: rgba(0, 0, 0, 0.7);
        opacity: 0.95;
        border-radius: 4px;
        min-width: 200px;
        box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.2);
        padding: 15px 5px 10px;
        display: grid;
        grid-template-columns: 1fr;
        row-gap: 12px;

        .mega-menu__column {
            min-width: 200px;
            padding: 0px 10px;
            position: relative;
        }

        h4 {
            a {
                color: #78bc27;
                font-weight: 600;
                &:hover {
                    color: white;
                }
            }
        }

        div {
            ul {
                min-width: 180px;
                position: absolute;
                top: 0;
                left: 100%;
                display: none;
            }
        }

        div:hover > ul {
            background: rgba(0, 0, 0, 0.7);
            border-radius: 0 4px 4px 0;
            display: flex;
            flex-direction: column;
        }

        .mega-menu__list {
            li {
                padding: 10px 15px;
                a {
                    color: #78bc27;
                    display: block;
                    &:hover {
                        color: white;
                    }
                }
            }
        }
    }
}
</style>
