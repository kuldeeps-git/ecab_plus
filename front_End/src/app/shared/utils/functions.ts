



/**
 * @description File Extension chechker
 * @param file 
 * @returns 
 */
export function isFileExtensionAllowed(file: File): boolean {
    const allowedExtensions = ['jpg', 'jpeg', 'png'];
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    return allowedExtensions.includes(fileExtension || '');
}

/**
 * 
 * @param file 
 * @param maxSizeInBytes 
 * @returns 
 */
export function isFileSizeAllowed(file: File, maxSizeInBytes: number): boolean {
    if (!file) {
        // If the file is not provided, consider it allowed.
        return true;
    }

    const fileSizeInBytes = file.size;
    return fileSizeInBytes <= maxSizeInBytes;
}


// import { AbstractControl, ValidationErrors } from '@angular/forms';

// export function fileExtensionValidator(allowedExtensions: string[]) {
//     return (control: AbstractControl): ValidationErrors | null => {
//         if (control.value) {
//             const file: File = control.value;
//             const fileName: string = file.name;
//             const fileExtension: string = fileName.split('.').pop()?.toLowerCase() || '';

//             if (!allowedExtensions.includes(fileExtension)) {
//                 return { fileExtensionNotAllowed: true };
//             }
//         }

//         return null;
//     };
// }


export function findRowByUserId(dataTable, userId) {
    let targetRow = null;

    dataTable.rows().every(function () {
        const rowData = this.data();
        if (rowData._id === userId) {

            targetRow = this.node();
            return false; // Stop iterating
        }
        return true; // Continue iterating
    });

    return targetRow;
}


export function highlightRow(dataTable, rowIdx) {
    const highlightedClass = 'highlighted-row';
    const highlightDuration = 3000; // 3 seconds (adjust the duration as needed)

    // Add the class to the row to apply the highlighting effect
    dataTable.row(rowIdx).nodes().to$().addClass(highlightedClass);

    // Remove the class after the specified duration
    setTimeout(() => {
        dataTable.row(rowIdx).nodes().to$().removeClass(highlightedClass);
    }, highlightDuration);
}



export function createVehicleSelectOption(vehiclesArr: any[]) {
    const vehicleOptions = {};
    vehiclesArr.forEach(vehicle => {
        vehicleOptions[vehicle._id] = vehicle.vehicleType;
    });
    return vehicleOptions;
}



