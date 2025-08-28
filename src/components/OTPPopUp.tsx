type OTPPopUpProps = {
  isOpen: boolean;
  otp: string;
  onChange: (value: string) => void;
  onVerify: () => void;
  onClose: () => void;
  isLoading?: boolean;
  email?: string;
};

const OTPPopUp = ({ isOpen, otp, onChange, onVerify, onClose, isLoading = false, email }: OTPPopUpProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="relative flex flex-col justify-center items-center bg-neutral-900 rounded-lg p-6 shadow-lg w-full max-w-sm">
        <button
          aria-label="Close"
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-200"
          onClick={onClose}
          disabled={isLoading}
        >
          ✕
        </button>
        <h2 className="text-white text-2xl mb-2">Enter OTP</h2>
        {email && <p className="text-gray-400 text-sm mb-3">We sent a 6-digit code to {email}</p>}
        <input
          type="text"
          placeholder="Enter your OTP"
          className="p-2 rounded-lg bg-neutral-800 text-white mb-4 w-full text-center tracking-widest"
          value={otp}
          maxLength={6}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ''))}
          disabled={isLoading}
        />
        <button
          className={`pink-background text-white py-2 px-4 rounded-lg w-full ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={onVerify}
          disabled={isLoading}
        >
          {isLoading ? 'Verifying...' : 'Verify OTP'}
        </button>
      </div>
    </div>
  )
}

export default OTPPopUp;