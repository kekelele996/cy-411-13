import { Body, Controller, Delete, Get, HttpStatus, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { ErrorCodes } from '../constants/errorCodes';
import { RequireAuth } from '../middlewares/auth';
import { TagInput, TagService } from '../services/tagService';
import { AppError } from '../utils/AppError';
import { logTemplate } from '../utils/logger';

@Controller('tags')
@UseGuards(RequireAuth)
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Get()
  list(@Req() request: Request) {
    return this.tagService.list(request.user!.id);
  }

  @Post()
  async create(@Req() request: Request, @Body() body: TagInput) {
    request.auditEntity = 'Tag';
    request.auditAction = 'Tag create';
    try {
      return await this.tagService.create(request.user!.id, body);
    } catch (error: any) {
      logTemplate('error', 'TAG_CREATE_FAILED', { id: 0, field: 'Tag.name', reason: error.message });
      throw new AppError(error.code || ErrorCodes.VALIDATION_FAILED, `Tag[id=0] controller create failed: ${error.message}`, error.status || HttpStatus.BAD_REQUEST);
    }
  }

  @Patch(':id')
  async update(@Req() request: Request, @Param('id') id: string, @Body() body: Partial<TagInput>) {
    request.auditEntity = 'Tag';
    request.auditEntityId = Number(id);
    request.auditAction = 'Tag update';
    try {
      return await this.tagService.update(request.user!.id, Number(id), body);
    } catch (error: any) {
      logTemplate('error', 'TAG_UPDATE_FAILED', { id, field: 'Tag.id', reason: error.message });
      throw new AppError(error.code || ErrorCodes.DATABASE_FAILED, `Tag[id=${id}] controller update failed: ${error.message}`, error.status || HttpStatus.BAD_REQUEST);
    }
  }

  @Delete(':id')
  async remove(@Req() request: Request, @Param('id') id: string) {
    request.auditEntity = 'Tag';
    request.auditEntityId = Number(id);
    request.auditAction = 'Tag delete';
    return this.tagService.remove(request.user!.id, Number(id));
  }
}
