import { Component, OnInit, ViewChild } from '@angular/core';
import Swal, { SweetAlertOptions } from 'sweetalert2'
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

import { CountryService } from 'src/app/shared/services/country.service';
import { CountryData } from './countryData';
import { FormGroup, FormBuilder } from '@angular/forms';

import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
@Component({
  selector: 'ngx-country',
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.scss']
})
export class CountryComponent implements OnInit {
  searchValue: string;
  countryOptions: string[] = [];
  countryNames: string[] = [];
  swalOptions: SweetAlertOptions;
  countryArr: any = [];
  searchForm: FormGroup;
  countryData: CountryData = {
    countryName: '',
    countryCode: '',
    countryCallingCode: '',
    countryCurrency: '',
    countryTimeZones: '',
    countryFlag: ''
  }


  @ViewChild('addCountry', { static: true }) private swalComponent: SwalComponent;


  constructor(private http: HttpClient, private countryService: CountryService, private formBuilder: FormBuilder) {

    this.searchForm = this.formBuilder.group({
      search: ['']
    });

    /**
     * 
    this.searchForm.controls['search'].valueChanges
      .pipe(debounceTime(300)) // Delay the API request by 300 milliseconds
      .subscribe(() => {
        this.searchCountry();
      });
     */

  }

  searchCountry(event?: any) {
    console.log(event);

    if (event) {
      this.searchValue = event.item
    } else {
      this.searchValue = this.searchForm.get('search').value;

    }


    this.countryService.filterCountry(this.searchValue).subscribe((result) => {


      this.countryArr = result;
    },
      (error) => {

        console.error(error);
      }
    )


  }



  ngOnInit() {
    this.fetchDbCountries();
    this.fetchCountryOptions();
    this.initializeSwalOptions();
    setTimeout(() => {
      console.log(this.countryNames);

    }, 0);
  }




  fetchCountryOptions() {
    this.http.get<any>('https://restcountries.com/v2/all').subscribe(
      (response) => {



        this.countryOptions = response.map((country: any) => country.name);

        this.initializeSwalOptions();
      },
      (error) => {

      }
    );
  }

  async initializeSwalOptions() {


    this.swalOptions = {

      title: 'Select Country',
      input: 'select',
      inputOptions: this.createCountryOptions(),
      inputPlaceholder: 'Select Country',
      showCancelButton: true,
      inputValidator: (value) => {
        return new Promise((resolve) => {

          if (this.checkUniqueCountry(value)) {
            resolve(this.handleSelectedCountry(value));
          } else {
            resolve('Already added Country ,Please Select Differnt')
          }
        })
      }
    }

  }



  handleSelectedCountry(selectedCountry: any): string | PromiseLike<string> {


    // Make the HTTP request to fetch country details
    this.http.get<any>(`https://restcountries.com/v2/name/${selectedCountry}`).subscribe(
      (response) => {
        const countryDetails = response.filter((country) => country.name === selectedCountry);



        //save coubntry data to interface
        this.countryData.countryName = countryDetails[0].name.toLowerCase();
        this.countryData.countryCode = countryDetails[0].alpha2Code;
        this.countryData.countryCallingCode = countryDetails[0].callingCodes[0];
        this.countryData.countryCurrency = countryDetails[0].currencies[0].name;
        this.countryData.countryTimeZones = countryDetails[0].timezones[0];
        this.countryData.countryFlag = countryDetails[0].flag;


        // 
        Swal.fire({
          icon: 'info',
          title: 'Country Details',
          html: `
            <div>
              <h4>Country Name: ${countryDetails[0].name}</h4>
              <p>Country Code: ${countryDetails[0].alpha2Code}</p>
              <p>Currency: ${countryDetails[0].currencies[0].name} (${countryDetails[0].currencies[0].code})</p>
              <p>Calling Code: +${countryDetails[0].callingCodes[0]}</p>
              <p>Time Zone : ${countryDetails[0].timezones[0]}</p>
                <img src="${countryDetails[0].flags.svg}" alt="Flag" width="100" height="100">
            </div>
          `,
          showConfirmButton: true,
          showCancelButton: true,
          confirmButtonText: "Add Country",
          timer: 10000
        }).then((result) => {
          if (result.isConfirmed) {


            //call add country api

            this.countryService.addCountry(this.countryData).subscribe((response) => {


              //refetch db countries
              this.countryArr.unshift(response)
              // this.fetchDbCountries()
            })

            Swal.fire({
              icon: 'success',
              title: 'Success',
              text: 'You added a country successfully!',
              showConfirmButton: false,
              timer: 2000
            });


          }
        });
      },
      (error) => {

      }
    );

    return selectedCountry;
  }


  createCountryOptions() {
    const options = {};
    this.countryOptions.forEach((country) => {
      options[country] = country;
    });
    console.log("options 214",options);
    
    return options;
  }

  fetchDbCountries() {
    this.countryService.getCountry().subscribe((response) => {

      this.countryArr = response;
      this.countryArr.forEach(country => {
        this.countryNames.push(country.countryName)
      });
    })

  }

  checkUniqueCountry(country: string) {
    if (this.countryArr.find((x: any) => x.countryName === country)) {
      return false;
    } else {
      return true;
    }
  }

  /**
   * 
  carouselOption4 = {
    items: 4,
    lazyLoad: true,
    loop: true,
    margin: 10,
    auto: true,
    autoplay: true,
    autoplayTimeout: 2500,
  }
   */


  /**
   * 
  typeaheadData = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(term => term.length < 1 ? []
        : this.countryNames.filter(v => typeof v === 'string' && v.toLowerCase().indexOf(term.toLowerCase()) > -1).slice(0, 10))
    );
   */

  /*
  
    inputFormatter = (item: any): string => {
      // Define how you want to format the displayed value
      return item ? item.toUpperCase() : '';
    };
  */

  /**
  resultFormatter = (item: any): string => {
    // Define how you want to format the displayed value
    return item ? item.toUpperCase() : '';
  };
   */


}



