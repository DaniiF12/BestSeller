import { Pipe, PipeTransform } from '@angular/core';
import { Posts } from '../Modelo/Posts';

@Pipe({
  name: 'postFilter'
})
export class PostFilterPipe implements PipeTransform {

  transform(posts: Posts[], filterBy: string): Posts[] {
    const filter = filterBy ? filterBy.toLocaleLowerCase() : null;
    if(filter){
      return posts.filter(ev => ev.title.toLocaleLowerCase().includes(filter))
    }
    return posts;
  }


}
