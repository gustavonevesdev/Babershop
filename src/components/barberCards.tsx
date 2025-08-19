import { Badge } from "./ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

export default function BarberCards(){
    return(
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>
                        Barba
                    </CardDescription>
                    <CardTitle>
                        Iago Avelar
                    </CardTitle>
                    <CardAction>
                        <Badge variant="destructive">
                            Atrasado
                        </Badge>
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        19/08/2025 9:20 
                    </div>
                    <div className="text-muted-foreground">
                        Whatsapp:(34) 9 xxxx-xxxx
                    </div>
                </CardFooter>
            </Card>
            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>
                        Corte + Barba
                    </CardDescription>
                    <CardTitle>
                        Paulo Vitor
                    </CardTitle>
                    <CardAction>
                        <Badge variant="default">
                            Confirmado
                        </Badge>
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        19/08/2025 9:30 
                    </div>
                    <div className="text-muted-foreground">
                        Whatsapp:(34) 9 xxxx-xxxx
                    </div>
                </CardFooter>
            </Card>
            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>
                        Corte
                    </CardDescription>
                    <CardTitle>
                        João Pedro Abijaudi
                    </CardTitle>
                    <CardAction>
                        <Badge variant="secondary">
                            Confirmado
                        </Badge>
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        19/08/2025 10:00 
                    </div>
                    <div className="text-muted-foreground">
                        Whatsapp:(34) 9 xxxx-xxxx
                    </div>
                </CardFooter>
            </Card>
            {/* <Link href="/agendamento"> */}
            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>
                        Corte
                    </CardDescription>
                    <CardTitle>
                        Gustavo Neves
                    </CardTitle>
                    <CardAction>
                        <Badge variant="outline">
                            Confirmado
                        </Badge>
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        19/08/2025 10:20 
                    </div>
                    <div className="text-muted-foreground">
                        Whatsapp:(34) 9 xxxx-xxxx
                    </div>
                </CardFooter>
            </Card>
            {/* </Link> */}
                
            
            
        </div>
    )
}