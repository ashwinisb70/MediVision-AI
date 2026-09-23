import { initials } from "../../utils/format";

const SIZES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
};

function Avatar({ user, size = "md", className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-to-br from-brand to-brand-2 font-bold text-white ring-2 ring-surface ${SIZES[size]} ${className}`}
    >
      {user?.avatar ? (
        <img src={user.avatar} alt="" className="h-full w-full object-cover" />
      ) : (
        initials(user?.name)
      )}
    </span>
  );
}

export default Avatar;
