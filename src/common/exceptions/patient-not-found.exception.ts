import { NotFoundException } from "@nestjs/common";
export class PatientNotFoundException extends NotFoundException {
    constructor(id: number) {
        super(`patient with ID ${id} does not exist`);
    }
}