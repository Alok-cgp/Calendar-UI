import React, { useState, useEffect } from 'react';
import { Modal, Button, Input, Textarea, Select } from '@/components/primitives';
import { EventModalProps } from '@/types/calendar.types';
import { formatDate } from '@/utils/date.utils';
import { EVENT_COLORS, EVENT_CATEGORIES } from '@/utils/event.utils';

export const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  event,
  prefilledDate,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    color: EVENT_COLORS[0].value,
    category: EVENT_CATEGORIES[0],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form when modal opens
  useEffect(() => {
    if (isOpen) {
      if (event) {
        // Editing existing event
        const startDate = new Date(event.startDate);
        const endDate = new Date(event.endDate);

        setFormData({
          title: event.title,
          description: event.description || '',
          startDate: formatDate(startDate, 'yyyy-MM-dd'),
          startTime: formatDate(startDate, 'HH:mm'),
          endDate: formatDate(endDate, 'yyyy-MM-dd'),
          endTime: formatDate(endDate, 'HH:mm'),
          color: event.color || EVENT_COLORS[0].value,
          category: event.category || EVENT_CATEGORIES[0],
        });
      } else if (prefilledDate) {
        // Creating new event with prefilled date
        const date = formatDate(prefilledDate, 'yyyy-MM-dd');
        const now = new Date();
        const startTime = `${String(now.getHours()).padStart(2, '0')}:00`;
        const endTime = `${String(now.getHours() + 1).padStart(2, '0')}:00`;

        setFormData({
          title: '',
          description: '',
          startDate: date,
          startTime: startTime,
          endDate: date,
          endTime: endTime,
          color: EVENT_COLORS[0].value,
          category: EVENT_CATEGORIES[0],
        });
      }
      setErrors({});
    }
  }, [isOpen, event, prefilledDate]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.startTime) {
      newErrors.startTime = 'Start time is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (!formData.endTime) {
      newErrors.endTime = 'End time is required';
    }

    // Check if end date/time is after start date/time
    if (formData.startDate && formData.startTime && formData.endDate && formData.endTime) {
      const startDateTime = new Date(`${formData.startDate}T${formData.startTime}`);
      const endDateTime = new Date(`${formData.endDate}T${formData.endTime}`);

      if (endDateTime <= startDateTime) {
        newErrors.endDate = 'End date/time must be after start date/time';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const startDateTime = new Date(`${formData.startDate}T${formData.startTime}`);
    const endDateTime = new Date(`${formData.endDate}T${formData.endTime}`);

    const eventData = {
      id: event?.id || '',
      title: formData.title.trim(),
      description: formData.description.trim(),
      startDate: startDateTime,
      endDate: endDateTime,
      color: formData.color,
      category: formData.category,
    };

    onSave(eventData);
    onClose();
  };

  const handleDelete = () => {
    if (event && onDelete) {
      if (window.confirm('Are you sure you want to delete this event?')) {
        onDelete(event.id);
        onClose();
      }
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={event ? 'Edit Event' : 'Create Event'}
      size="md"
    >
      <div className="space-y-4">
        {/* Title */}
        <Input
          label="Title *"
          type="text"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Event title"
          maxLength={100}
          error={errors.title}
          autoFocus
        />

        {/* Description */}
        <Textarea
          label="Description"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Event description (optional)"
          rows={3}
          maxLength={500}
          error={errors.description}
        />

        {/* Start Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start Date *"
            type="date"
            value={formData.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            error={errors.startDate}
          />
          <Input
            label="Start Time *"
            type="time"
            value={formData.startTime}
            onChange={(e) => handleChange('startTime', e.target.value)}
            error={errors.startTime}
          />
        </div>

        {/* End Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="End Date *"
            type="date"
            value={formData.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            error={errors.endDate}
          />
          <Input
            label="End Time *"
            type="time"
            value={formData.endTime}
            onChange={(e) => handleChange('endTime', e.target.value)}
            error={errors.endTime}
          />
        </div>

        {/* Color Picker */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Color
          </label>
          <div className="flex gap-2 flex-wrap">
            {EVENT_COLORS.map((color) => (
              <button
                key={color.value}
                type="button"
                onClick={() => handleChange('color', color.value)}
                className="w-10 h-10 rounded-lg border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                style={{
                  backgroundColor: color.value,
                  borderColor: formData.color === color.value ? '#000' : 'transparent',
                }}
                title={color.name}
                aria-label={`Select ${color.name} color`}
              />
            ))}
          </div>
        </div>

        {/* Category */}
        <Select
          label="Category"
          value={formData.category}
          onChange={(value) => handleChange('category', value)}
          options={EVENT_CATEGORIES.map((cat) => ({ value: cat, label: cat }))}
        />

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          <div>
            {event && onDelete && (
              <Button variant="danger" onClick={handleDelete}>
                Delete
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              {event ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};