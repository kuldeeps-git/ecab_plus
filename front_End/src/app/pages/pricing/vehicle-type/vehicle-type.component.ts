import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, HostListener, NgZone, OnInit, Renderer2, ViewChild } from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import Swal, { SweetAlertOptions } from 'sweetalert2'
import { VehicleData } from './vehicleData';
import { VehicleTypeService } from './vehicleType.service';
import { getServerBaseUrl } from '../../../config';



@Component({
  selector: 'ngx-vehicle-type',
  templateUrl: './vehicle-type.component.html',
  styleUrls: ['./vehicle-type.component.scss']
})
export class VehicleTypeComponent implements OnInit {


  vehicleOptions: string[] = [];
  swalOptions: SweetAlertOptions;
  oldVehicle: object;
  serverUrl: string = getServerBaseUrl()
  vehicleArr: any = [];
  vehicleData: VehicleData = {
    vehicleType: '',
    vehicleImage: ''
  }

  isEdit: boolean = false;



  @ViewChild('vehicleTypeForm', { static: true }) private swalComponent: SwalComponent;


  constructor(private http: HttpClient, private vehicleTypeService: VehicleTypeService) { }


  ngOnInit(): void {
    this.initializeSwalOptions();
    this.fetchDbVehicles()


  }


  openEditVehicleModel(vehicle: any) {
    this.isEdit = true



    const swalOptions = this.initializeSwalOptions(vehicle);
    Swal.fire(swalOptions)


  }

  openAddVehicleModel() {
    this.isEdit = false



    const swalOptions = this.initializeSwalOptions();
    Swal.fire(swalOptions)


  }

  initializeSwalOptions(vehicle?: any) {

    this.oldVehicle = vehicle
    const self = this;
    console.log(vehicle);
    const swalTitle = this.isEdit ? 'Edit Vehicle Type' : 'Enter Vehicle-Type';
    this.swalOptions = {
      title: swalTitle,
      showCancelButton: true,
      allowOutsideClick: false,
      didDestroy() {

        self.isEdit = false;

      },
      html: `
        <input type="text" id="vehicleTypeInput" class="swal2-input" placeholder="Enter Vehicle-Type" value="${vehicle?.vehicleType}"required>
        <input type="file" class="swal2-file" id="fileInput" accept="image/*" required>
      `,
      preConfirm: () => {
        const vehicleTypeInput = document.querySelector('#vehicleTypeInput') as HTMLInputElement;
        const fileInput = document.querySelector('#fileInput') as HTMLInputElement;
        const edit = this.isEdit;


        let vehicleType = vehicleTypeInput.value;
        console.log(vehicle);
        if (vehicle) {

          vehicleTypeInput.value = vehicle.vehicleType //patch value
        }
        vehicleType = vehicleType.toLowerCase()
        let file = fileInput.files[0];
        let fileString;
        if (vehicle && !file) {
          fileString = this.serverUrl + "/img/vehicles/" + vehicle.vehicleImage
        }

        return new Promise((resolve, reject) => {

          if (vehicleType.trim() === '') {
            Swal.showValidationMessage('Vehicle-Type cannot be empty');
            Swal.getConfirmButton().disabled = false;
          } else if (!this.checkUniqueVehicle(vehicleType)) {
            Swal.showValidationMessage('Vehicle-Type Already Exist');
            Swal.getConfirmButton().disabled = false;
          }
          else if (!file && !vehicle) {
            Swal.showValidationMessage('Please select a file');
            Swal.getConfirmButton().disabled = false;
          }
          else {

            resolve(self.handleVehiclType({
              vehicleType: vehicleType,
              file: file,
              edit: edit,
              fileString: fileString,
              vehicleId: vehicle?._id
            }));

          }
        });


      }




    };
    return this.swalOptions;
  }


  handleVehiclType(selectedVehicle: any): string | PromiseLike<string> {

    const formData = new FormData(); // Create a new FormData object

    this.vehicleData.vehicleType = selectedVehicle.vehicleType;
    formData.append('vehicleType', this.vehicleData.vehicleType);

    const edit = selectedVehicle.edit;
    const fileString = selectedVehicle.fileString
    const vehicleId = selectedVehicle.vehicleId

    if (selectedVehicle.file) {
      this.vehicleData.vehicleImage = selectedVehicle.file;
      formData.append('vehicleImage', this.vehicleData.vehicleImage);
    }

    formData.forEach((value, key) => {

    });

    Swal.fire({
      icon: 'info',
      title: 'Vehicle Details',
      html: `
                    <div>
                      <h4>Vehicle Type: ${selectedVehicle.vehicleType}</h4>
                      ${selectedVehicle.file
          ? `<img src="${URL.createObjectURL(selectedVehicle.file)}" alt="Vehicle Image" width="200">`
          : `<img src="${fileString}" alt="Default Image" width="200">`
        }
                                    </div>
                   `,
      showConfirmButton: true,
      showCancelButton: true,

      confirmButtonText: edit ? "Update Vehicle" : "Add Vehicle",
      timer: 10000
    }).then((result) => {
      if (result.isConfirmed) {

        if (edit) {

          this.vehicleTypeService.updateVehicle(formData, vehicleId).subscribe((result) => {

            if (!result.success) {

              let showError;
              if (result.errorMessage.vehicleType) {
                showError = result.errorMessage.vehicleType
              } else
                showError = result.errorMessage
              // Show an error message to the user
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: showError,
                showConfirmButton: false,
                timer: 4000
              });

            } else {



              this.fetchDbVehicles()

              // this.vehicleArr.pop(this.oldVehicle)
              //               this.vehicleArr.unshift(result.successMessage);


              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'You Updated a vehicle successfully!',
                showConfirmButton: false,
                timer: 2000
              });
            }

          })
        } else {
          this.vehicleTypeService.addVehicle(formData).subscribe((result) => {

            if (!result.success) {

              let showError;
              if (result.errorMessage.vehicleType) {
                showError = result.errorMessage.vehicleType
              } else
                showError = result.errorMessage
              // Show an error message to the user
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: showError,
                showConfirmButton: false,
                timer: 4000
              });

            } else {

              this.fetchDbVehicles()

              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'You added a vehicle successfully!',
                showConfirmButton: false,
                timer: 2000
              });
            }

          })
        }



      }
    })


    return selectedVehicle;
  }


  fetchDbVehicles() {
    this.vehicleTypeService.getVehicle().subscribe((response) => {

      this.vehicleArr = response
      console.log(this.vehicleArr);


    })

  }


  checkUniqueVehicle(vehicle: string) {
    if (this.vehicleArr.find((x: any) => x.vehicleType === vehicle)) {
      return false;
    } else {
      return true;
    }
  }

}


















