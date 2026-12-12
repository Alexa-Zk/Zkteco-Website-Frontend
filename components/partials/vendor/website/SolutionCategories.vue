<template lang="html">
    <section class="ps-store-list">
        <div class="container" v-if="formattedSolution">
            <div class="ps-section__header">
                <h3>{{ formattedSolution.name }}</h3>
                <p>
                    ZKTeco has developed professional industry solutions for
                    different industries' properties and scale
                </p>
            </div>
            <div class="ps-section__content">
                <div class="placeholder-image-grid" v-if="loading">
                    <content-placeholders
                        :rounded="true"
                        v-for="x in 9"
                        :key="x"
                    >
                        <content-placeholders-img />
                        <content-placeholders-heading />
                    </content-placeholders>
                </div>
                <div class="row">
                    <div
                        class="col-xl-4 col-lg-4 col-md-6 col-sm-6 col-12 "
                        v-for="item in formattedSolution.solutions"
                        :key="item.id"
                    >
                        <article class="ps-block--store-2">
                            <div
                                class="ps-block__content bg--cover"
                                :style="{
                                    backgroundImage: `linear-gradient(to right bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),url(${item.image[0].url})`
                                }"
                            >
                                <figure>
                                    <h4>{{ item.title }}</h4>
                                </figure>
                            </div>
                            <div class="ps-block__author">
                                <a class="ps-block__user" href="#">
                                    <img
                                        src="/static/img/vendor/store/vendor-150x150.jpg"
                                        alt="martfury"
                                    />
                                </a>
                                <nuxt-link
                                    class="ps-btn"
                                    :to="localePath(`/solution-details/${item.slug}/`)"
                                >
                                    Learn More
                                </nuxt-link>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { mapState } from 'vuex';

export default {
    name: 'Solutions',
    props: ['formattedSolution'],
    computed: {
        ...mapState({
            loading: state => state.website.loading
        })
    }
};
</script>

<style lang="scss" scoped>
.ps-store-list {
    padding-top: 10px;
    .ps-section__header {
        padding: 10px 0 20px;
    }
}
.ps-block--store-2 {
    height: 340px;
    .ps-block__content {
        height: 80%;
        h4 {
            color: white;
            font-size: 22px;
        }
    }
    .ps-block__user {
        opacity: 0;
    }
}
.placeholder-image-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-gap: 40px;
}

a {
    color: #000 !important;
}
</style>
