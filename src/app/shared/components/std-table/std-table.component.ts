import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../models/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {
  @Input() getStdsInfo !: Array<Istd>
  @Output() emiteditobj : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output() emitremovid : EventEmitter<string> = new EventEmitter<string>()

  constructor(
    private _matDialog : MatDialog

  ) { }

  ngOnInit(): void {
  }

  trackByFun(index : number, std : Istd){
    return std.stdId
  }

  onEdit(obj: Istd){
    this.emiteditobj.emit(obj)
  }

   onRemove(id: string){
    console.log(id);
     console.log(id);
        let config = new MatDialogConfig()
        config.width = '350px'
        config.disableClose = true
        config.data = `Are you sure, you want to remove student with id ${id} ?`
        let refDialog = this._matDialog.open(GetConfirmComponent, config)
        refDialog.afterClosed().subscribe(confirm => {
          if(confirm){
            this.emitremovid.emit(id)
          }
  })

}

}
