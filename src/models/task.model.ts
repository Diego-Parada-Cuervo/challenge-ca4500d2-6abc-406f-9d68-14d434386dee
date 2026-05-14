import { Type } from 'class-transformer';
import { IsString, IsNotEmpty } from 'class-validator';
import { TaskStatus } from '../models/task.model';

export class CreateTaskDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @Type(() => TaskStatus)
  status: TaskStatus;
}