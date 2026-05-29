import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ipost } from '../../model/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input()posts!:Array<ipost>
@Output()emitremovepost :EventEmitter<number>=new EventEmitter<number>()
@Output()emitedit :EventEmitter<ipost>=new EventEmitter<ipost>()

  constructor(private _matdailog : MatDialog) { }

  ngOnInit(): void {
  }

  ondeletebtn(id:number){

let config=new MatDialogConfig()
config.disableClose=true
config.width='400px'
config.data=`Are sure delete data form data bd`
let matref=this._matdailog.open(GetconfirmComponent, config)
matref.afterClosed()
.subscribe((isconform) => {
  if(isconform){
this.emitremovepost.emit(id)
  }
})
  }

  trackpost(index :number, student :ipost){
    return student.id
  }


  oneditbtn(post:ipost){
    this.emitedit.emit(post)
  }

}
