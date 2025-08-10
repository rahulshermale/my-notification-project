import React from 'react';

interface ReminderPopupProps {
  onClose: () => void;
  onSetReminder: (time: Date) => void;
}

const ReminderPopup: React.FC<ReminderPopupProps> = ({ onClose, onSetReminder }) => {
  // State for the reminder time input
  const [reminderTime, setReminderTime] = React.useState('');

  const handleReminderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setReminderTime(event.target.value);
  };

  const handleSetReminder = () => {
    const reminderDate = new Date(reminderTime);
    if (reminderDate.toString() === 'Invalid Date') {
      alert('Please enter a valid reminder date and time.');
    } else {
      onSetReminder(reminderDate);
      onClose();
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-4">
        <h3 className="text-xl font-bold mb-4">Set Reminder</h3>
        <input
          type="datetime-local"
          value={reminderTime}
          onChange={handleReminderChange}
          className="border border-gray-300 p-2 rounded-lg w-full mb-4"
        />
        <div className="flex justify-end">
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded-lg mr-2"
            onClick={handleSetReminder}
          >
            Set Reminder
          </button>
          <button
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-1 px-2 rounded-lg"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReminderPopup;
