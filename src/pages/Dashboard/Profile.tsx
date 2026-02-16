import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";

const Profile = () => {
    const { user } = useAuth();
    const [username, setUsername] = useState("");
    const [instagram, setInstagram] = useState("");
    const [tiktok, setTiktok] = useState("");
    const [youtube, setYoutube] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            getProfile();
        }
    }, [user]);

    const getProfile = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('username, instagram_username, tiktok_username, youtube_channel')
                .eq('id', user?.id)
                .single();

            if (error && error.code !== 'PGRST116') {
                throw error;
            }

            if (data) {
                setUsername(data.username || "");
                setInstagram(data.instagram_username || "");
                setTiktok(data.tiktok_username || "");
                setYoutube(data.youtube_channel || "");
            }
        } catch (error: any) {
            console.error('Error loading user data!', error.message);
        } finally {
            setLoading(false);
        }
    };

    const updateProfile = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            const updates = {
                id: user?.id,
                username,
                instagram_username: instagram,
                tiktok_username: tiktok,
                youtube_channel: youtube,
                updated_at: new Date(),
            };

            const { error } = await supabase.from('profiles').upsert(updates);

            if (error) {
                throw error;
            }
            toast.success("Perfil actualizado correctamente");
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="container max-w-2xl py-10">
                <Card className="border-border bg-card">
                    <CardHeader>
                        <CardTitle>Mi Perfil</CardTitle>
                        <CardDescription>
                            Gestiona tus cuentas vinculadas para agilizar tus pedidos.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={updateProfile} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" value={user?.email} disabled className="bg-muted" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="instagram">Usuario de Instagram (@)</Label>
                                <Input
                                    id="instagram"
                                    placeholder="@usuario"
                                    value={instagram}
                                    onChange={(e) => setInstagram(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tiktok">Usuario de TikTok (@)</Label>
                                <Input
                                    id="tiktok"
                                    placeholder="@usuario"
                                    value={tiktok}
                                    onChange={(e) => setTiktok(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="youtube">Canal de YouTube (URL)</Label>
                                <Input
                                    id="youtube"
                                    placeholder="https://youtube.com/..."
                                    value={youtube}
                                    onChange={(e) => setYoutube(e.target.value)}
                                />
                            </div>

                            <Button type="submit" disabled={loading}>
                                {loading ? "Guardando..." : "Guardar Cambios"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Profile;
