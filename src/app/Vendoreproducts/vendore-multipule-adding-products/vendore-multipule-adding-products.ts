import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { AddingNewProducytApis } from '../../vendoreProductServices/addingNewProduct/adding-new-producyt-apis';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-vendore-multipule-adding-products',
  standalone: false,
  styleUrl: './vendore-multipule-adding-products.css',
  templateUrl: './vendore-multipule-adding-products.html',
})
export class VendoreMultipuleAddingProducts {
  @ViewChild('fileInput') fileInputRef?: ElementRef<HTMLInputElement>;

  selectedFile: File | null = null;
  isDragging = false;
  uploading = false;

  private readonly maxFileSizeBytes = 10 * 1024 * 1024;
  private readonly allowedExtensions = ['.xlsx', '.xls'];
  downloading = false;
  message = '';
  error = '';

  constructor(private productAdding: AddingNewProducytApis, private changedetection: ChangeDetectorRef) { }

  handleDownloadTemplate(): void {
    this.downloading = true;
    this.message = '';
    this.error = '';

    this.productAdding.gettingTemplate().subscribe({
      next: (blobData: Blob) => {
        const blob = new Blob([blobData], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'vendor_products_template.xlsx';

        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);

        this.downloading = false;
        this.message = 'Excel template downloaded successfully.';
        this.changedetection.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.downloading = false;
        this.error = err.error?.detail || 'Unable to download the Excel template.';
        this.changedetection.detectChanges();
      }
    });
  }



  validateFile(file: File | undefined | null): boolean {
    if (!file) {
      return false;
    }

    const fileName = file.name.toLowerCase();
    const isValidExtension = this.allowedExtensions.some((ext) =>
      fileName.endsWith(ext)
    );

    if (!isValidExtension) {
      this.error = 'Please select an Excel file (.xlsx or .xls).';
      this.selectedFile = null;
      return false;
    }

    if (file.size > this.maxFileSizeBytes) {
      this.error = 'File size must be less than 10 MB.';
      this.selectedFile = null;
      return false;
    }

    this.error = '';
    this.message = '';
    this.selectedFile = file;
    return true;
  }

  handleFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.validateFile(input.files?.[0]);
  }

  handleDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  handleDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  handleDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    this.validateFile(event.dataTransfer?.files?.[0]);
  }

  handleChooseFile(): void {
    this.fileInputRef?.nativeElement.click();
  }

  handleRemoveFile(): void {
    this.selectedFile = null;
    this.error = '';
    this.message = '';
    if (this.fileInputRef?.nativeElement) {
      this.fileInputRef.nativeElement.value = '';
    }
  }

  handleUpload(): void {
    if (!this.selectedFile) {
      this.error = 'Please select an Excel file first.';
      return;
    }

    this.uploading = true;
    this.message = '';
    this.error = '';

    this.productAdding.multipleProductsAdding(this.selectedFile).pipe(
      finalize(() => {
        this.uploading = false;
        this.changedetection.detectChanges();
      })
    ).subscribe({
      next: (response) => {
        this.message = response?.message || 'Products uploaded successfully.';
        this.selectedFile = null;
        if (this.fileInputRef?.nativeElement) {
          this.fileInputRef.nativeElement.value = '';
        }
        this.changedetection.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.error = err.error?.detail || err.error?.message || 'Unable to upload the Excel file.';
        this.changedetection.detectChanges();
      },
    });
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) {
      return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
}
