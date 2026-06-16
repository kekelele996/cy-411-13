import { Tag } from 'antd';
import { Tag as TagEntity } from '../../types/entities';

export function TagBadge({ tag }: { tag: TagEntity }) {
  return <Tag color={tag.color}>{tag.name}</Tag>;
}
