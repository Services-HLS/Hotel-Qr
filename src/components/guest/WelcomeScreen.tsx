import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useApp } from '@/context/AppContext';
import { Utensils, QrCode, Lock, LayoutDashboard, ChefHat } from 'lucide-react';
import { toast } from 'sonner';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { KitchenDisplay } from '@/components/kitchen/KitchenDisplay';

interface WelcomeScreenProps {
    onViewMenu: () => void;
}

export function WelcomeScreen({ onViewMenu }: WelcomeScreenProps) {
    const { dispatch, state } = useApp();

    const [activeTab, setActiveTab] = useState('guest');
    const [entryMode, setEntryMode] = useState<'qr' | 'manual'>('qr');
    const [showScanner, setShowScanner] = useState(false);

    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
    const [adminCredentials, setAdminCredentials] = useState({
        username: '',
        password: '',
    });

    const [details, setDetails] = useState({
        roomNumber: '',
        name: state.guestName || '',
        mobile: state.contactNumber || '',
    });

    const scannerRef = useRef<Html5QrcodeScanner | null>(null);

    /* ================================
       QR SCANNER (REAL QR, IGNORE VALUE)
    ================================ */
    useEffect(() => {
        if (showScanner && activeTab === 'guest' && entryMode === 'qr') {
            const scanner = new Html5QrcodeScanner(
                'reader',
                { fps: 10, qrbox: { width: 250, height: 250 } },
                false
            );

            scanner.render(onScanSuccess, () => { });
            scannerRef.current = scanner;

            return () => {
                scanner.clear().catch(() => { });
            };
        }
    }, [showScanner, activeTab, entryMode]);

    const onScanSuccess = (_decodedText: string) => {
        toast.success('QR Code Scanned Successfully');

        // Ignore QR value completely, do not set room number
        setDetails(prev => ({ ...prev, roomNumber: '' }));

        scannerRef.current?.clear().catch(() => { });
        setShowScanner(false);

        onViewMenu();
    };

    /* ================================
       MANUAL SUBMIT
    ================================ */
    const handleSubmitGuest = (e: React.FormEvent) => {
        e.preventDefault();

        if (entryMode === 'manual' && !details.roomNumber) {
            toast.error('Please enter room number');
            return;
        }

        if (!details.name || !details.mobile) {
            toast.error('Please fill in all details');
            return;
        }

        if (details.mobile.length !== 10) {
            toast.error('Please enter a valid 10-digit mobile number');
            return;
        }

        dispatch({
            type: 'SET_GUEST_DETAILS',
            payload: details,
        });

        onViewMenu();
    };

    /* ================================
       ADMIN LOGIN
    ================================ */
    const handleAdminLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (
            adminCredentials.username === 'admin' &&
            adminCredentials.password === 'admin123'
        ) {
            setIsAdminLoggedIn(true);
            toast.success('Welcome, Admin!');
        } else {
            toast.error('Invalid credentials');
        }
    };

    /* ================================
       KITCHEN VIEW
    ================================ */
    if (activeTab === 'kitchen') {
        return (
            <div className="min-h-screen bg-background relative">
                <Button
                    variant="outline"
                    className="absolute top-4 right-4 z-50"
                    onClick={() => setActiveTab('guest')}
                >
                    Exit Kitchen View
                </Button>
                <KitchenDisplay />
            </div>
        );
    }

    /* ================================
       ADMIN VIEW
    ================================ */
    if (activeTab === 'admin' && isAdminLoggedIn) {
        return (
            <div className="min-h-screen bg-background relative">
                <Button
                    variant="outline"
                    className="absolute top-4 right-4 z-50"
                    onClick={() => {
                        setActiveTab('guest');
                        setIsAdminLoggedIn(false);
                    }}
                >
                    Exit Admin View
                </Button>
                <AdminDashboard />
            </div>
        );
    }

    /* ================================
       MAIN UI
    ================================ */
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            <div className="relative w-full max-w-md space-y-8 animate-fade-in">
                <div className="text-center space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center shadow-xl shadow-primary/20">
                        <Utensils className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h1 className="font-serif text-4xl font-bold text-white tracking-tight">Grand Hotel</h1>
                    <p className="text-white/80 text-lg">Exquisite In-Room Dining</p>
                </div>

                <Card className="glass-card border-none shadow-2xl overflow-hidden">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <div className="bg-background/50 backdrop-blur-md border-b border-white/10 p-1">
                            <TabsList className="grid w-full grid-cols-3 bg-transparent">
                                <TabsTrigger value="guest">Guest</TabsTrigger>
                                <TabsTrigger value="admin">Admin</TabsTrigger>
                                <TabsTrigger value="kitchen">Kitchen</TabsTrigger>
                            </TabsList>
                        </div>

                        <CardContent className="p-6">
                            <TabsContent value="guest" className="mt-0 space-y-6">
                                {/* ENTRY MODE SELECTOR */}
                                <div className="space-y-2">
                                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Entry Method</Label>
                                    <Select
                                        value={entryMode}
                                        onValueChange={(v) => {
                                            setEntryMode(v as 'qr' | 'manual');
                                            setShowScanner(false);
                                        }}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select entry method" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="qr">Scan QR Code</SelectItem>
                                            <SelectItem value="manual">Enter Details Manually</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* QR MODE */}
                                {entryMode === 'qr' && (
                                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                                        {!showScanner ? (
                                            <Button
                                                className="w-full h-12 text-lg"
                                                variant="outline"
                                                onClick={() => setShowScanner(true)}
                                            >
                                                <QrCode className="mr-2 h-5 w-5" />
                                                Start QR Scan
                                            </Button>
                                        ) : (
                                            <div className="space-y-4">
                                                <div
                                                    id="reader"
                                                    className="w-full bg-white rounded-lg overflow-hidden"
                                                />
                                                <Button
                                                    variant="ghost"
                                                    className="w-full text-destructive"
                                                    onClick={() => {
                                                        scannerRef.current?.clear().catch(() => { });
                                                        setShowScanner(false);
                                                    }}
                                                >
                                                    Cancel Scan
                                                </Button>
                                            </div>
                                        )}
                                        <p className="text-center text-xs text-muted-foreground mt-4">
                                            Scan the QR code in your room to access the menu directly.
                                        </p>
                                    </div>
                                )}

                                {/* MANUAL MODE */}
                                {entryMode === 'manual' && (
                                    <form onSubmit={handleSubmitGuest} className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                                        <div className="space-y-2">
                                            <Label htmlFor="room">Room Number</Label>
                                            <Input
                                                id="room"
                                                value={details.roomNumber}
                                                onChange={(e) => setDetails({ ...details, roomNumber: e.target.value })}
                                                placeholder="e.g. 101"
                                                className="bg-background/50"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="name">Guest Name</Label>
                                            <Input
                                                id="name"
                                                value={details.name}
                                                onChange={(e) => setDetails({ ...details, name: e.target.value })}
                                                placeholder="Your Name"
                                                className="bg-background/50"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="mobile">Mobile Number</Label>
                                            <Input
                                                id="mobile"
                                                type="tel"
                                                value={details.mobile}
                                                maxLength={10}
                                                onChange={(e) => {
                                                    if (e.target.value.length <= 10) setDetails({ ...details, mobile: e.target.value });
                                                }}
                                                placeholder="10-digit number"
                                                className="bg-background/50"
                                            />
                                        </div>

                                        <Button type="submit" className="w-full btn-premium py-6 text-lg rounded-xl mt-2">
                                            View Our Menu
                                        </Button>
                                    </form>
                                )}
                            </TabsContent>

                            <TabsContent value="admin" className="mt-0 space-y-6">
                                <div className="text-center mb-6">
                                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-3">
                                        <LayoutDashboard className="w-6 h-6 text-primary" />
                                    </div>
                                    <h2 className="text-xl font-semibold">Admin Access</h2>
                                    <p className="text-sm text-muted-foreground">Manage menu and settings</p>
                                </div>
                                {!isAdminLoggedIn && (
                                    <form onSubmit={handleAdminLogin} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="username">Username</Label>
                                            <Input
                                                id="username"
                                                placeholder="admin"
                                                value={adminCredentials.username}
                                                onChange={(e) => setAdminCredentials({ ...adminCredentials, username: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="password">Password</Label>
                                            <Input
                                                id="password"
                                                type="password"
                                                placeholder="••••••••"
                                                value={adminCredentials.password}
                                                onChange={(e) => setAdminCredentials({ ...adminCredentials, password: e.target.value })}
                                            />
                                        </div>
                                        <Button type="submit" className="w-full">
                                            <Lock className="mr-2 h-4 w-4" />
                                            Login
                                        </Button>
                                        <div className="text-xs text-center text-muted-foreground mt-4">
                                            Try: admin / admin123
                                        </div>
                                    </form>
                                )}
                            </TabsContent>

                            <TabsContent value="kitchen" className="mt-0 space-y-6">
                                <div className="text-center mb-6">
                                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-3">
                                        <ChefHat className="w-6 h-6 text-primary" />
                                    </div>
                                    <h2 className="text-xl font-semibold">Kitchen Display</h2>
                                    <p className="text-sm text-muted-foreground">View and manage orders</p>
                                </div>
                                <p className="text-center text-muted-foreground">
                                    Switching to full Kitchen Display view...
                                </p>
                            </TabsContent>
                        </CardContent>
                    </Tabs>
                </Card>
            </div>
        </div>
    );
}
