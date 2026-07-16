export default function Avatar({ seed, size = 64, style, className = '' }) {
  return (
    <img
      className={`avatar ${className}`}
      src={`https://i.pravatar.cc/150?img=${seed}`}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size, ...style }}
      loading="lazy"
    />
  )
}
