// src/app/account/page.tsx (SERVER)
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/current-user';
import ProfileForm from '@/components/account/ProfileForm';
import PasswordForm from '@/components/account/PasswordForm';
import LogoutDangerZone from '@/components/account/LogoutDangerZone';
import AvatarPicker from '@/components/account/AvatarPicker';

export default async function AccountPage() {
    const user = await getCurrentUser();
    if (!user) redirect('/login');

    const displayName =
        user.username ??
        user.name ??
        user.fullName ??
        user.email?.split('@')[0];

    const initials = (
        displayName
            ?.match(/\b(\p{L})/gu)
            ?.slice(0, 2)
            .join('') ?? 'U'
    ).toUpperCase();

    return (
        <main className='p-4 max-w-md mx-auto space-y-4'>
            {/* Header card */}
            <section className='rounded-xl border bg-white p-4 flex items-center gap-3'>
                <AvatarPicker
                    userId={user.id}
                    avatar={user.avatar}
                    initials={initials}
                />
                <div className='min-w-0'>
                    <div className='font-medium text-gray-900 truncate'>
                        {displayName}
                    </div>
                    <div className='text-sm text-gray-500 truncate'>
                        {user.email}
                    </div>
                </div>
            </section>

            {/* Profile */}
            <ProfileForm
                initial={{
                    displayName: displayName ?? '',
                    email: user.email ?? '',
                    phone: user.phone ?? '',
                    address: user.address ?? '',
                    birthDate: (user.birthDate ?? user.dob ?? '').slice(0, 10),
                }}
            />

            {/* Password */}
            <PasswordForm />

            {/* Logout / Delete */}
            <LogoutDangerZone />
        </main>
    );
}
