import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StaffService } from '../../services/staff.service';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './staff.html'
})
export class Staff implements OnInit{

  registros:any[]=[];

  constructor(private staffService:StaffService){}

  ngOnInit(){
    this.cargarDatos();
  }

  cargarDatos(){
    this.staffService.obtenerStaff().subscribe(resp=>{
      this.registros = resp;
    });
  }

}