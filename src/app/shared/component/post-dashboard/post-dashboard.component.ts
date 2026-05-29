import { Component, OnInit } from '@angular/core';
import { ipost } from '../../model/post';
import { SnackbarService } from 'src/app/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  posteditobj!:ipost
postArr :Array<ipost>=[
   {
    "userId": 4,
    "id": 37,
    "title": "provident vel ut sit ratione est",
    "body": "debitis et eaque non officia sed nesciunt pariatur vel\nvoluptatem iste vero et ea\nnumquam aut expedita ipsum nulla in\nvoluptates omnis consequatur aut enim officiis in quam qui"
  },
  {
    "userId": 4,
    "id": 38,
    "title": "explicabo et eos deleniti nostrum ab id repellendus",
    "body": "animi esse sit aut sit nesciunt assumenda eum voluptas\nquia voluptatibus provident quia necessitatibus ea\nrerum repudiandae quia voluptatem delectus fugit aut id quia\nratione optio eos iusto veniam iure"
  },
  {
    "userId": 4,
    "id": 39,
    "title": "eos dolorem iste accusantium est eaque quam",
    "body": "corporis rerum ducimus vel eum accusantium\nmaxime aspernatur a porro possimus iste omnis\nest in deleniti asperiores fuga aut\nvoluptas sapiente vel dolore minus voluptatem incidunt ex"
  }
]
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onaddpost(addpost:ipost){
  this.postArr.unshift(addpost)
  this._snackbar.opensnackbar(`Post is a ${addpost.title} Added succefully `)
  }

  ondelete(id:number){
    let getindex=this.postArr.findIndex(p => (p.id===id))
    let removed=this.postArr.splice(getindex, 1)
  this._snackbar.opensnackbar(`Post is a ${removed[0].id} Removed succefully `)

  }

  oneditbtn(posttedit:ipost){
this.posteditobj=posttedit
  }


  onupdatebtn(updatepost:ipost){
    let getindex=this.postArr.findIndex(p => (p.id===updatepost.id))
    this.postArr[getindex]=updatepost
  this._snackbar.opensnackbar(`Post is a ${updatepost.title} Update succefully `)

  }

}
