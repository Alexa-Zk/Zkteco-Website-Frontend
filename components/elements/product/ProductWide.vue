<template lang="html">
    <div class="ps-product ps-product--wide" v-if="product">
        <div class="ps-product__thumbnail">
            <nuxt-link :to="localePath(`/product/${product.id}/`)">
                <img
                    :src="product.images[0].src"
                    alt="martfury"
                />
            </nuxt-link>
        </div>
        <div class="ps-product__container">
            <div class="ps-product__content">
                <nuxt-link
                    :to="localePath(`/product/${product.id}/`)"
                    class="ps-product__title"
                >
                    {{ product.name }}
                </nuxt-link>
                <p class="ps-product__vendor">
                    Sold by:
                    <nuxt-link :to="localePath('/shop')">
                        {{ product.categories[0].name }}
                    </nuxt-link>
                </p>
                <ul class="ps-product__desc">
                    <li v-html="product.description">
                        
                    </li>
                    
                </ul>
            </div>
            <div class="ps-product__shopping">
                <p v-if="product.backedorders === true" class="ps-product__price sale">
                    ${{ product.price }}
                    <del class="ml-2">
                        ${{ product.price }}
                    </del>
                </p>
                <p v-else class="ps-product__price">
                    ${{ product.price }}
                </p>
                <a class="ps-btn" href="#" @click.prevent="handleAddToCart">
                    Add to cart
                </a>
                <ul class="ps-product__actions">
                    <li>
                        <a href="#" @click.prevent="handleAddItemToWishlist">
                            <i class="icon-heart"></i>
                            Wishlist
                        </a>
                    </li>
                    <!-- <li>
                        <a href="#" @click.prevent="handleAddItemToCompare">
                            <i class="icon-chart-bars"></i>
                            Compare
                        </a>
                    </li> -->
                </ul>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from 'vuex';
import { baseUrl } from '~/repositories/Repository';
import Rating from '../Rating';
import ProductQuickview from '~/components/elements/detail/ProductQuickview';
export default {
    name: 'ProductWide',
    props: {
        product: {
            type: Object,
            require: true,
            default: () => {}
        }
    },
    computed: {
        ...mapState({
            cartItems: state => state.cart.cartItems
        }),
        baseUrl() {
            return baseUrl;
        }
    },

    data: () => ({
        productRating: 5,
        productModal: false,
        productPreload: true,
        isImageLoaded: false,
        quickviewDialog: false
    }),

    methods: {
        handleAddToCart() {
            let item = {
                id: this.product.id,
                quantity: 1,
                price: this.product.price
            };
            this.$store.dispatch('cart/addProductToCart', item);
            this.getCartProduct(this.cartItems);
            this.$notify({
                group: 'addCartSuccess',
                title: 'Success!',
                text: `${this.product.title} has been added to your cart!`
            });
        },

        handleAddItemToWishlist() {
            let item = {
                id: this.product.id
            };

            this.$store.dispatch('wishlist/addItemToWishlist', item);
            this.$notify({
                group: 'addCartSuccess',
                title: 'Add to wishlist!',
                text: `${this.product.title} has been added to your wishlist !`
            });
        },

        handleAddItemToCompare() {
            let item = {
                id: this.product.id
            };
            this.$store.dispatch('compare/addItemToCompare', item);
            this.$notify({
                group: 'addCartSuccess',
                title: 'Add to Compare!',
                text: `${this.product.title} has been added to your compare !`
            });
        },

        async getCartProduct(products) {
            let listOfIds = [];
            products.forEach(item => {
                listOfIds.push(item.id);
            });
            const response = await this.$store.dispatch(
                'product/getCartProducts',
                listOfIds
            );
            if (response) {
                this.$store.commit('cart/setLoading', false);
            }
        }
    }
};
</script>

<style lang="scss" scoped>
.ps-product--wide {
    .ps-product__thumbnail {
        min-width: auto;
    }

    .ps-product__content {
        width: 70%;
    }
} 

</style>
