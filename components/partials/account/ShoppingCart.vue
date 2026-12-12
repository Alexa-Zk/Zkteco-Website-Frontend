<template lang="html">
    <div class="ps-section--shopping ps-shopping-cart">
        <div class="container">
            <div class="ps-section__header">
                <h1>Shopping Cart</h1>
            </div>
            <div class="ps-section__content">
                <table-shopping-cart v-if="cartProducts !== null" />
                <p v-else>Cart empty</p>
                <div class="ps-section__cart-actions">
                    <nuxt-link :to="localePath('/shop')" class="ps-btn">
                        <i class="icon-arrow-left mr-2"></i>
                        Back to Shop
                    </nuxt-link>
                </div>
            </div>
            <div class="ps-section__footer">
                <div class="row justify-content-end">
                    <!-- <div class="col-xl-4 col-lg-4 col-md-12 col-sm-12 col-12 ">
                        <figure>
                            <figcaption>Coupon Discount</figcaption>
                            <div class="form-group">
                                <input
                                    class="form-control"
                                    type="text"
                                    placeholder=""
                                />
                            </div>
                            <div class="form-group">
                                <button class="ps-btn ps-btn--outline">
                                    Apply
                                </button>
                            </div>
                        </figure>
                    </div> -->
                    <div
                        class="col-xl-4 col-lg-4 col-md-12 col-sm-12 col-12 "
                    ></div>
                    <div class="col-xl-4 col-lg-4 col-md-12 col-sm-12 col-12 ">
                        <div class="ps-block--shopping-total">
                            <div class="ps-block__header">
                                <p>
                                    Product Quantity <span> {{ total }}</span>
                                </p>
                            </div>
                            <div class="ps-block__content">
                                <ul class="ps-block__product">
                                    <li
                                        v-for="(product, index) in cartProducts "
                                    >
                                        <span class="ps-block__estimate">
                                            <nuxt-link
                                                :to="localePath(`/store/product/${product.id}`)"
                                                class="ps-product__title"
                                            >
                                                {{ product.name }}
                                                <br />
                                                Categories: {{product.categories[0].name}}
                                                <br />
                                                Quantity: {{ getCartItemIndex(product) }}
                                            </nuxt-link>
                                        </span>
                                    </li>
                                </ul>
                                <!-- <h3>
                                    Total <span> {{currency}} {{ amount | formatMoney }}</span>
                                </h3> -->
                            </div>
                        </div>
                        <nuxt-link
                            :to="localePath('/store/account/checkout')"
                            class="ps-btn ps-btn--fullwidth"
                        >
                            Proceed to checkout
                        </nuxt-link>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from 'vuex';
import TableShoppingCart from '~/components/partials/account/modules/TableShoppingCart';

export default {
    name: 'ShoppingCart',
    components: { TableShoppingCart },
    computed: {
        ...mapState({
            cartItems: state => state.cart.cartItems,
            total: state => state.cart.total,
            amount: state => state.cart.amount,
            cartProducts: state => state.product.cartProducts,
            currency: state => state.app.currency
        })
    },
    methods: {
        getCartItemIndex (product) {
            const selected = this.cartItems.filter(item => item.id === product.id)
            return selected[0] ? selected[0].quantity : 0
        }
    }
};
</script>

<style lang="scss" scoped></style>
