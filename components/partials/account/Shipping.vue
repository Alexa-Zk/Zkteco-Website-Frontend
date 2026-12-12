<template lang="html">
    <div class="ps-checkout ps-section--shopping">
        <div class="container">
            <div class="ps-section__header">
                <h1>Shipping Information</h1>
            </div>
            <div class="ps-section__content">
                <div class="row">
                    <div class="col-xl-8 col-lg-8 col-md-12 col-sm-12">
                        <div class="ps-block--shipping">
                            <div class="ps-block__panel">
                                <figure>
                                    <small>Contact</small>
                                    <p>{{ personalDetails.email }}</p>
                                    <nuxt-link :to="localePath('/store/account/checkout')">
                                        <a>Change</a>
                                    </nuxt-link>
                                </figure>
                                <figure>
                                    <small>Ship to</small>
                                    <p>
                                        {{ personalDetails.address }}
                                        {{ personalDetails.apartment }}
                                    </p>
                                    <nuxt-link :to="localePath('/store/account/checkout')">
                                        <a>Change</a>
                                    </nuxt-link>
                                </figure>
                            </div>

                            <h4>Delivery Method</h4>
                            <div class="ps-block__panel">
                                <v-radio-group v-model="column" column>
                                    <v-radio
                                        label="Pay on delivery"
                                        value="2"
                                    ></v-radio>
                                    <v-radio
                                        label="Pick up(No shipping Fees)"
                                        value="3"
                                    ></v-radio>
                                </v-radio-group>
                            </div>

                            <h4>Shipping Method</h4>
                            <div class="ps-block__panel">
                                <div v-if="column === '2'">
                                    <pay-on-delivery-method />
                                </div>

                                <figure v-else>
                                    <pickup-delivery-method />
                                </figure>
                            </div>
                            <div class="ps-block__footer">
                                <nuxt-link :to="localePath('/store/account/checkout')">
                                    <a>
                                        <i class="icon-arrow-left mr-2"></i>
                                        Return to information
                                    </a>
                                </nuxt-link>
                                <nuxt-link
                                    :to="localePath('/store/account/payment')"
                                    class="ps-btn"
                                >
                                    Continue to payment
                                </nuxt-link>
                            </div>
                        </div>
                    </div>
                    <div
                        class="col-xl-4 col-lg-4 col-md-12 col-sm-12  ps-block--checkout-order"
                    >
                        <module-order-summary :shipping="true" :shipping-cost="shippingCost" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from 'vuex';

import ModuleOrderSummary from '~/components/partials/account/modules/ModuleOrderSummary';
import PayOnDeliveryMethod from '~/components/partials/account/modules/PayOnDeliveryMethod';
import PickupDeliveryMethod from '~/components/partials/account/modules/PickupDeliveryMethod';
export default {
    name: 'Shipping',
    components: {
        ModuleOrderSummary,
        PayOnDeliveryMethod,
        PickupDeliveryMethod
    },
    data() {
        return {
            column: '2'
        };
    },
    computed: {
        ...mapState({
            personalDetails: state => state.shipping.personalDetails,
            shippingCost: state => state.shipping.shippingCost
        })
    },
    created() {
        const response = this.$store.dispatch(
            'shipping/getDeliveryMethod',
            this.column
        );
    },
    watch: {
        column: function(newAction, oldAction) {
            const response = this.$store.dispatch(
                'shipping/getDeliveryMethod',
                this.column
            );
            const shipping = this.$store.dispatch(
                'shipping/getShippingCost',
                0
            );
        }
    }
};
</script>

<style lang="scss" scoped>
.ps-block--shipping {
    .ps-block__panel {
        figure {
            // display: block;
        }
        .ps-content-information {
            display: flex;
            justify-content: space-between;
            small {
                width: 50%;
            }
        }
    }
}
</style>
