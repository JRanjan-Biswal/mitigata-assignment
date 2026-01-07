"use client";

import { memo, useState } from "react";
import Image from "next/image";

const DEFAULT_AVATAR = "/images/default-avatar.svg";

/**
 * InfoItem Component - Clean, minimal info display
 */
const InfoItem = memo(function InfoItem({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2">
      <span className="text-slate-500 text-sm">{label}</span>
      <span className="text-slate-800 text-sm font-medium text-right max-w-[60%] truncate">
        {value || "—"}
      </span>
    </div>
  );
});

/**
 * Section Component - Groups related info with a title
 */
const Section = memo(function Section({ title, children }) {
  return (
    <div className="mb-4 last:mb-0">
      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">
        {title}
      </h4>
      <div className="divide-y divide-slate-100">{children}</div>
    </div>
  );
});

/**
 * UserDetailPane Component
 * Modern card-based user details display
 */
export const UserDetailPane = memo(function UserDetailPane({ user }) {
  const [imgError, setImgError] = useState(false);

  // Empty state
  if (!user) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-50/50">
        <div className="text-center px-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-700 mb-1">No User Selected</h3>
          <p className="text-sm text-slate-400">Select a user to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-50/50 p-4">
      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        {/* Card Header - Gradient Banner */}
        <div className="h-20 bg-gradient-to-r from-teal-500 via-teal-400 to-cyan-400 relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.1)%22%2F%3E%3C%2Fsvg%3E')] opacity-60" />
        </div>

        {/* Avatar - Overlapping header */}
        <div className="flex justify-center -mt-12 relative z-10">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-white ring-4 ring-white shadow-lg">
            <Image
              src={imgError || !user.image ? DEFAULT_AVATAR : user.image}
              onError={() => setImgError(true)}
              alt={`${user.firstName} ${user.lastName}`}
              width={96}
              height={96}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        {/* User Identity */}
        <div className="text-center pt-3 pb-4 px-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">@{user.username}</p>
          <div className="flex justify-center gap-2 mt-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-600 border border-teal-100">
              #{user.id}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-100">
              {user.age} years
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Online
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-5">
          {/* Contact */}
          <Section title="Contact">
            <InfoItem label="Email" value={user.email} />
            <InfoItem label="Phone" value={user.phone} />
          </Section>

          {/* Address */}
          <Section title="Address">
            <InfoItem label="Street" value={user.address?.address} />
            <InfoItem label="City" value={user.address?.city} />
            <InfoItem label="State" value={`${user.address?.state} ${user.address?.postalCode}`} />
          </Section>

          {/* Company */}
          <Section title="Company">
            <InfoItem label="Name" value={user.company?.name} />
            <InfoItem label="Title" value={user.company?.title} />
            <InfoItem label="Department" value={user.company?.department} />
          </Section>

          {/* Bank */}
          <Section title="Payment">
            <InfoItem label="Card" value={user.bank?.cardType} />
            <InfoItem label="Number" value={`•••• ${user.bank?.cardNumber?.slice(-4) || "••••"}`} />
            <InfoItem label="Currency" value={user.bank?.currency} />
          </Section>
        </div>
      </div>
    </div>
  );
});

export default UserDetailPane;

