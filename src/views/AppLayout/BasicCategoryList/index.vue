<template>
  <div class="app-home"> 
    <div class="sample-items">
      <div class="items" id="sample-items">
        <CategoryItem v-for="item in basicExamples" :itemData="item" :key="item.categoryName" />
      </div>
    </div>
  </div>
</template>
<script>
 
import CategoryItem from "./CategoryItem";
 
import {basicExamples} from "@/router/category";

export default {
  name: "CategoryList",
  components: { 
    CategoryItem, 
  },

  data() {
    return {
      basicExamples,
      activePath: ""
    };
  },

  methods: {
     
  }
};
</script>

<style   scoped>
.app-home {
  width: 100%;
  height: 100%;
}

.sample-items { 
  height: 100% ;
  background: black; 
}

.items {
  height: 100%;
  overflow: auto;
}
</style>