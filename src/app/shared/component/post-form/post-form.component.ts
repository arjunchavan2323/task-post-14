import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ipost } from '../../model/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit, OnChanges {
  @Input()getpostedit!:ipost
@ViewChild('postform') postform!:NgForm
isineditmode:boolean=false
@Output()addpost:EventEmitter<ipost>=new EventEmitter<ipost>()
@Output()updatepost:EventEmitter<ipost>=new EventEmitter<ipost>()

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getpostedit'].currentValue){
      this.isineditmode=true
      this.postform.form.patchValue(this.getpostedit)
    }
  }

  onsubmit(){
if(this.postform.valid){
  let post_new:ipost={
    ...this.postform.value,
    id:Date.now()
  }
  this.addpost.emit(post_new)
  this.postform.reset()
}
  }

  onupdate(){
  if(this.postform.valid){
      let new_updatepos:ipost={
      ...this.postform.value,
      id:this.getpostedit.id
    }
  this.updatepost.emit(new_updatepos)
  this.isineditmode=false
  this.postform.reset() 
  } 
  }

}
