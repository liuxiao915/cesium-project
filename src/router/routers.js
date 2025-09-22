// 路由配置 
import { basicExamples } from "./category"

let basicItems = [];
let index = 1;
console.log("基础实例");
basicExamples.forEach(item => {
    console.log(item.categoryName);
    item.items.forEach(i => {
        i.index = index;
        basicItems.push(i);
        index++;
    })
})

export default [...basicItems]