 <template>
  <div class="category-item">
    <div class="item-title">{{itemData.categoryName}}</div>
    <div class="list">
      <Item
        v-for="item in itemData.items"
        :key="item.path"
        :sampleItem="item"
        :activePath="activePath"
        @itemClick="itemClick"
      />
    </div>
  </div>
</template>
 <script>
import Item from "../ExampleItemCard";
export default {
  components: {
    Item
  },

  data() {
    return {
      count: [],
      activePath: "",
      scroll: 0
    };
  },

  props: {
    itemData: {
      type: Object
    }
  },

  methods: {
    itemClick(item) {
      // this.$router.push(item.path);
      window.open(item.path)
      // window.open(`${window.location.origin}/#${item.path}`)
      this.activePath = item.path;
    }
  }
};
</script>

<style   scoped>
.category-item{
  border: 1px solid  rgb(14 34 133 / 68%);
}

.item-title { 
    height: 50px;
    background: rgb(14 34 133 / 68%);
    color: white;
    line-height: 50px;
    font-size: 22px;
    padding-left: 20px;
}

</style>