import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { ErrorCodes } from '../constants/errorCodes';
import { Messages } from '../constants/messages';
import { TAG_COLORS } from '../constants/tag';
import { Tag } from '../models/tag';
import { AppError } from '../utils/AppError';
import { logTemplate } from '../utils/logger';

export interface TagInput {
  name: string;
  color?: string;
}

@Injectable()
export class TagService {
  constructor(
    @InjectRepository(Tag) private readonly tagRepo: Repository<Tag>
  ) {}

  async list(userId: number) {
    logTemplate('info', 'TAG_LIST_START', { userId });
    return this.tagRepo.find({
      where: { userId },
      order: { createdAt: 'ASC', id: 'ASC' }
    });
  }

  async findById(userId: number, id: number) {
    const tag = await this.tagRepo.findOne({ where: { id, userId } });
    if (!tag) {
      throw new AppError(ErrorCodes.TAG_NOT_FOUND, `Tag[id=${id}] not found`, HttpStatus.NOT_FOUND);
    }
    return tag;
  }

  async findByIds(userId: number, ids: number[]) {
    if (!ids.length) return [];
    const tags = await this.tagRepo.find({ where: { id: In(ids), userId } });
    return tags;
  }

  async create(userId: number, input: TagInput) {
    logTemplate('info', 'TAG_CREATE_START', { userId, name: input.name });
    const existing = await this.tagRepo.findOne({ where: { userId, name: input.name } });
    if (existing) {
      logTemplate('warn', 'TAG_CREATE_FAILED', { id: 0, field: 'Tag.name', reason: 'duplicate' });
      throw new AppError(ErrorCodes.TAG_NAME_DUPLICATE, 'Tag name already exists');
    }
    const color = input.color || 'blue';
    if (!TAG_COLORS.includes(color as any)) {
      logTemplate('warn', 'TAG_CREATE_FAILED', { id: 0, field: 'Tag.color', reason: 'invalid' });
      throw new AppError(ErrorCodes.TAG_COLOR_INVALID, `Tag color invalid: ${color}`);
    }
    const tag = this.tagRepo.create({
      userId,
      name: input.name,
      color
    });
    const saved = await this.tagRepo.save(tag);
    logTemplate('info', 'TAG_CREATE_SUCCESS', { id: saved.id });
    return { message: Messages.TAG_CREATED, tag: saved };
  }

  async update(userId: number, id: number, input: Partial<TagInput>) {
    logTemplate('info', 'TAG_UPDATE_START', { id, fields: Object.keys(input).join(',') });
    const tag = await this.findById(userId, id);
    if (input.name && input.name !== tag.name) {
      const existing = await this.tagRepo.findOne({ where: { userId, name: input.name } });
      if (existing) {
        logTemplate('warn', 'TAG_UPDATE_FAILED', { id, field: 'Tag.name', reason: 'duplicate' });
        throw new AppError(ErrorCodes.TAG_NAME_DUPLICATE, 'Tag name already exists');
      }
      tag.name = input.name;
    }
    if (input.color) {
      if (!TAG_COLORS.includes(input.color as any)) {
        logTemplate('warn', 'TAG_UPDATE_FAILED', { id, field: 'Tag.color', reason: 'invalid' });
        throw new AppError(ErrorCodes.TAG_COLOR_INVALID, `Tag color invalid: ${input.color}`);
      }
      tag.color = input.color;
    }
    const saved = await this.tagRepo.save(tag);
    logTemplate('info', 'TAG_UPDATE_SUCCESS', { id: saved.id });
    return { message: Messages.TAG_UPDATED, tag: saved };
  }

  async remove(userId: number, id: number) {
    logTemplate('info', 'TAG_DELETE_START', { id });
    const tag = await this.findById(userId, id);
    await this.tagRepo.remove(tag);
    logTemplate('info', 'TAG_DELETE_SUCCESS', { id });
    return { message: Messages.TAG_DELETED };
  }
}
