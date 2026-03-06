const WhatsAppButton = () => {
  const phone = "2348036135713";
  const message = encodeURIComponent("Hello I am interested in your services.");
  const url = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.129 6.742 3.047 9.375L1.053 31.25l6.094-1.953A15.9 15.9 0 0 0 16.004 32C24.824 32 32 24.822 32 16S24.824 0 16.004 0zm9.32 22.598c-.39 1.098-1.936 2.012-3.168 2.277-.844.18-1.945.32-5.656-1.215-4.75-1.965-7.807-6.79-8.043-7.105-.227-.316-1.906-2.54-1.906-4.844s1.207-3.437 1.633-3.906c.426-.47.93-.586 1.238-.586.309 0 .617.004.887.016.285.012.668-.109 1.047.797.39.93 1.324 3.23 1.441 3.465.117.234.195.508.039.82-.156.316-.234.512-.469.79-.234.277-.492.617-.703.828-.234.234-.477.488-.207.957.273.469 1.211 2 2.602 3.238 1.785 1.59 3.289 2.082 3.758 2.316.469.234.742.195 1.016-.117.273-.313 1.172-1.367 1.484-1.836.313-.469.625-.39 1.055-.234.43.156 2.727 1.285 3.195 1.52.469.234.781.351.898.546.117.195.117 1.129-.273 2.227z"/>
      </svg>
    </a>
  );
};

export default WhatsAppButton;
