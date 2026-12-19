import { Box, Card, CardContent, Typography } from "@mui/material"
import { SkillCategory } from "../types/skill"

type SkillCardProps = SkillCategory & {
    activeId: string | null
    onHover: (id: string) => void
    onLeave: () => void
    onTap: (id: string) => void
}

export const SkillCard: React.FC<SkillCardProps> = ({ title, logos, activeId, onHover, onLeave, onTap }) => {
    return (
        <Card
            sx={{
                bgcolor: '#020617',
                borderRadius: 3,
                border: '1px solid rgba(148,163,184,0.5)',
                boxShadow: '0 18px 50px rgba(15,23,42,0.9)',
                width: {xs: '100%', sm: 280},
                maxWidth: {xs: 280, sm: 'none'},
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <CardContent sx={{ p: {xs: 1, sm: 1.5}, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography sx={{ fontSize: {xs: 12, sm: 14}, color: '#9ca3af', mb: {xs: 0.75, sm: 1.5}, textAlign: 'center' }}>
                    {title}
                </Typography>

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: {xs: 0.5, sm: 1},
                        justifyItems: 'center',
                        flex: 1,
                    }}
                >
                    {logos.map(logo => (
                        <Box
                            key={logo.id}
                            onMouseEnter={() => onHover(logo.id)}
                            onMouseLeave={onLeave}
                            onClick={() => onTap(logo.id)}
                            sx={{
                                width: '100%',
                                aspectRatio: '1',
                                maxWidth: {xs: 50, sm: 70},
                                borderRadius: 2,
                                border: '1px solid',
                                borderColor: activeId === logo.id ? 'rgba(96,165,250,0.9)' : 'rgba(148,163,184,0.35)',
                                boxShadow: activeId === logo.id ? '0 0 14px rgba(59,130,246,0.45)' : 'none',
                                bgcolor: 'rgba(15,23,42,0.55)',
                                cursor: 'default',
                                WebkitTapHighlightColor: 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                transition: 'transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease',
                                '@media (hover: hover)': { '&:hover': { transform: 'scale(1.06)' } },
                                '& img': {
                                    width: '70%',
                                    height: '70%',
                                    objectFit: 'contain',
                                },
                            }}
                            title={logo.label}
                        >
                            {typeof logo.icon === 'string' ? (
                                <img 
                                    src={logo.icon} 
                                    alt={logo.label || ''} 
                                />
                            ) : (
                                logo.icon
                            )}
                        </Box>
                    ))}
                </Box>
            </CardContent>
        </Card>
    )
}
