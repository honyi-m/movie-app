const Loading = () => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="flex gap-2 mb-4">
      <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:0ms]" />
      <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:150ms]" />
      <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:300ms]" />
    </div>
    <span className="tracking-widest text-sm text-slate-300">LOADING</span>
  </div>
);

export default Loading;
