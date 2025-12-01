<template>
  <div>
    <div>
      <h2>Создать пост</h2>
      <div class="btns">
        <my-button @click="dialog">Создать пост</my-button>
        <my-input v-model="searchPost"></my-input>
        <my-select v-model="sortOptions"></my-select>
      </div>

    </div>
    <my-modal v-model:show="validDialog" @hiddenDialog="hiddenDialog"><!--ловим событие от MyModal -->
      <PostForm @create="CreatePost"></PostForm><!--подписываемся на дочернее события(из PostForm) в компоненте -->
    </my-modal>

    <div v-if="loadingPost">идет загрузка</div>
    <Post-list :posts="searchSortedPost" @remove="removePost" v-else></Post-list><!-- передаем значение(которое оно ожидает) в компонент, ловимсобытие -->
    <ListPages v-model:currentPage='curretPage'
               :page="totalPage"
               :total-post="this.posts.length"
    ></ListPages>
  </div>
</template>

<script>
import axios from "axios";
import PostList from "@/components/PostList.vue";
import PostForm from "@/components/PostForm.vue";
import ListPages from "@/components/ListPages.vue";
//имплонтируем компоненты из файлов

export default {
  components: {ListPages, PostForm, PostList},//объявляем компоненты
  data(){
    return{
      posts:[//создаем массив объектов с описанием ПОСТОВ, которые возвращаются от апи postFetch

      ],
      validDialog:false,
      loadingPost:false,
      sortOptions:'',
      searchPost:'',//строка поиска
      curretPage:1,//текущая страница
      totalPage:10,//сколько постов на странцие
    }
  },
  methods:{

    CreatePost(post){ //заносим наш пост в общий массив постов
      this.posts.push(post);
      this.validDialog = false;
    },
    removePost(post){//аргумент от событие это пост
      this.posts = this.posts.filter(function (p){//проходим по массиву постов и сравниваем id, если совпадает то возвращется false значит не попадает
        return p.id !== post.id// в итоговый массив
      })
    },
    dialog(){
        this.validDialog = true;//показываем модальное окно
    },
    hiddenDialog(event){
      this.validDialog = event;//получаем от Mymodal событие с аргументом false для скрытия модального окна
    },
    async postFetch(){
      this.loadingPost = true;//добавляем заместо постов загрузку
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts',{
          /*params:{
            _page:this.page
          }*/
        });
        console.log(response)
        this.posts = response.data;//засовываем ответ от сервера в массив постов
      }catch (err){
        console.log('error axios')
      }
      this.loadingPost = false;//убираем загрузку
    },
  },
  mounted() {//в хук моунтеда(когда компонент уже генерируется) активируем функцию подгрузки постов
    this.postFetch();
  },
  computed:{
    sortPost(){
      let result = [...this.posts];//копия массива
      //сначало определяем какие посты показываем
      const start = (this.curretPage - 1) * this.totalPage;
      const end = start + this.totalPage;
      result = result.slice(start, end);
      console.log(result)
      //сортировка постов
      if (this.sortOptions === 'title'){
        result.sort((a,b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
      }else if(this.sortOptions === 'body'){
        result.sort((a,b) => a.body.toLowerCase().localeCompare(b.body.toLowerCase()));
      }
      return result
    },
    searchSortedPost(){
      return this.sortPost.filter(post =>
        post.title.includes(this.searchPost)//поиск по заголовку
      )
    },
  }

}
</script>

<style>
*{
  font-family: Arial, sans-serif;
  padding: 1px;
}
.btns{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>