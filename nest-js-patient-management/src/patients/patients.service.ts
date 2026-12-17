import { Header, Injectable, Param } from '@nestjs/common';
import { filter } from 'rxjs';
import { Inject } from '@nestjs/common';


@Injectable()
export class PatientsService {

    private patients = [
        {
            id: 1,
            name: 'Rahul',
            email: 'rahul@gmail.com',
            age: 25,
            city: 'Pune'
        },
        {
            id: 2,
            name: 'Priya',
            email: 'priya@gmail.com',
            age: 24,
            city: 'Mumbai'
        }
    ];

    getAllPatients() {

        return {
            success: true,
            message: 'Patients fetched successfully',
            data: this.patients
        };

    }

    getPatientById(id: number) {

        const patient = this.patients.find(
            patient => patient.id === id
        );

        if (!patient) {
            return {
                success: false,
                message: 'Patient not found'
            };
        }

        return {
            success: true,
            message: 'Patient fetched successfully',
            data: patient
        };
    }

    getPatientsByCity(city: string) {
        const filterPatients = this.patients.filter(
            patients => patients.city.toLocaleLowerCase() === city.toLocaleLowerCase()
        );

        return {
            success: true,
            message: 'Patients filter successfully',
            total: filterPatients.length,
            data: filterPatients
        };
    }

    searchPatients(name: string) {
        const result = this.patients.filter(
            patient => patient.name.toLocaleLowerCase().includes(name.toLocaleLowerCase())
        );

        return {
            success: true,
            total: result.length,
            data: result
        };
    }

    getPatientsWithPagination(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const data = this.patients.slice(skip, skip + limit);
        return {
            success: true,
            page, limit,
            total: this.patients.length,
            data
        };
    }

    createPatient(body: any) {
        const newPatient = {
            id: this.patients.length + 1,
            ...body
        };
        this.patients.push(newPatient);
        return {
            success: true,
            message: 'Patient created successfully',
            data: newPatient
        };
    }
    getPatientHeaders(
        authorization: string | undefined,
        userAgent: string | undefined,
        contentType: string | undefined
    ) {
        return {
            success: true,
            message: 'Request headers fetched successfully',
            data: {
                authorization,
                userAgent,
                contentType
            }
        };
    }

    getRequestInfo(data: {
        method: string;
        url: string;
        path: string;
        ip: string | undefined;
        userAgent: string | undefined;
        authorizationPresent: boolean;
        query: unknown;
        params: unknown;
    }) {

        return {
            success: true,
            message: 'Request information fetched successfully',
            data
        };

    }

    getCustomResponse() {

        return {
            success: true,
            message: 'Custom response sent successfully',
            data: {
                application: 'Patient Management',
                version: '1.0.0'
            }
        };

    }

    createPatientCustom(body: any) {
        const newPatient = {
            id: this.patients.length + 1,
            ...body
        };
        this.patients.push(newPatient);

        return {
            success: true,
            message: 'Patient created successfully',
            data: newPatient
        };
    }
}

