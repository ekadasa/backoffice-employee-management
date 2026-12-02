import { Service } from '@angular/core';
import { Employee, EmployeeFormModel } from '../models/employee.model';
import { generateEmployees, nextId } from './mock-employee-generator';

// Data mock diberi delay untuk simulasi menunggu response dari server
const MOCK_DELAY_MS = 600;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

@Service()
export class MockEmployeeApi  {
  #store: Employee[] = generateEmployees(200);

  async list(): Promise<Employee[]> {
    await this.#delay();
    return this.#store.map(employee => clone(employee));
  }

  async add(input: EmployeeFormModel): Promise<Employee> {
    await this.#delay();
    const employee: Employee = { id: nextId(this.#store), ...input };
    this.#store = [employee, ...this.#store];
    return clone(employee);
  }

  #delay(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, MOCK_DELAY_MS));
  }
}
