import { Card, Space, Typography } from 'antd';
import { Activity } from '../../types/entities';
import { formatCarbon, formatDate } from '../../utils/formatters';
import { CategoryBadge } from './CategoryBadge';
import { TagBadge } from './TagBadge';

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <Card className="activity-card" size="small">
      <Space direction="vertical" size={6} style={{ width: '100%' }}>
        <Space style={{ justifyContent: 'space-between', width: '100%' }}>
          <CategoryBadge category={activity.category} />
          <Typography.Text strong>{formatCarbon(activity.carbonValue)}</Typography.Text>
        </Space>
        <Typography.Text>{activity.subType} · {Number(activity.amount).toFixed(2)} {activity.unit}</Typography.Text>
        {activity.tags && activity.tags.length > 0 && (
          <Space wrap size={4}>
            {activity.tags.map((tag) => (
              <TagBadge key={tag.id} tag={tag} />
            ))}
          </Space>
        )}
        <div className="split-line">
          <span>{formatDate(activity.recordDate)}</span>
          <span>{activity.note || '无备注'}</span>
        </div>
      </Space>
    </Card>
  );
}

