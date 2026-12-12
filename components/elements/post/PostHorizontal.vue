<template lang="html">
    <article class="ps-post ps-post--horizontal">
        <div class="ps-post__thumbnail">
            <nuxt-link
                :to="localePath(`/blog/${post.slug}`)"
                class="ps-post__overlay"
            ></nuxt-link>
            <img :src="post.thumbnail" :alt="post.title" />
        </div>
        <div class="ps-post__content">
            <div class="ps-post__top">
                <div class="ps-post__meta">
                    <nuxt-link
                        v-for="category in post.categories"
                        :to="localePath('/blog')"
                        :key="category.id"
                    >
                        {{ category.text }}
                    </nuxt-link>
                </div>
                <nuxt-link :to="localePath(`/blog/${post.slug}/`)" class="ps-post__title">
                    {{ post.title }}
                </nuxt-link>
                <div class="ps-post__desc">
                    <p>
                        Lorem ipsum dolor sit amet, dolor siterim consectetur
                        adipiscing elit. Phasellus duio faucibus est sed…
                    </p>
                </div>
            </div>
            <p>
                December 17, 2019 by
                <nuxt-link :to="localePath('/blog')">
                    drfurion
                </nuxt-link>
            </p>
        </div>
    </article>
</template>
<script>
export default {
    props: {
        post: {
            type: Object,
            default: {}
        }
    }
};
</script>
