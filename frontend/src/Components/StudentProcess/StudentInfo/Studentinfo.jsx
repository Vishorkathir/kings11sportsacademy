import {
	Avatar,
	Box,
	Button,
	Chip,
	Divider,
	IconButton,
	Paper,
	Stack,
	Typography,
} from '@mui/material'

const sideMenu = [
	{ label: 'Dashboard', icon: '📊' },
	{ label: 'Student Activities', icon: '👥' },
	{ label: 'Match Information', icon: '🏏' },
	{ label: 'Media Upload', icon: '📤' },
	{ label: 'Shop Information', icon: '🛒' },
	{ label: 'Settings', icon: '⚙️', active: true },
]

const battingStats = [
	{ label: 'Runs', value: '1,248' },
	{ label: 'Average', value: '48.5' },
	{ label: 'SR', value: '134.2' },
	{ label: 'Highest', value: '112*' },
]

const bowlingStats = [
	{ label: 'Wickets', value: '32' },
	{ label: 'Economy', value: '4.21' },
	{ label: 'Best Figures', value: '5/28' },
]

const contactInfo = [
	{ label: 'Email Address', value: 'arjunsharma@k11sports.com' },
	{ label: 'Batch / Role', value: 'Fully Fit - Grade A' },
]

const personalInfo = [
	{ label: 'Phone Number', value: '+91 98200 12345' },
	{ label: 'Coach Notes', value: 'Exceptional technique against pace.' },
]

const topTabs = ['Dashboard', 'Academy', 'Shop', 'Profile']

export default function Studentinfo() {
	return (
		<Box
			sx={{
				minHeight: '100vh',
				bgcolor: '#f5f7fb',
				display: 'flex',
				'@keyframes fadeUp': {
					from: { opacity: 0, transform: 'translateY(12px)' },
					to: { opacity: 1, transform: 'translateY(0)' },
				},
			}}
		>
			<Box
				sx={{
					width: 240,
					bgcolor: '#fff',
					borderRight: '1px solid #e8edf5',
					p: 2,
				}}
			>
				<Stack direction="row" alignItems="center" gap={1.2} sx={{ mb: 2.2 }}>
					<Box
						sx={{
							width: 32,
							height: 32,
							borderRadius: 1.6,
							bgcolor: '#0b5aa0',
							color: '#fff',
							display: 'grid',
							placeItems: 'center',
							fontSize: 14,
						}}
					>
						🏆
					</Box>
					<Box>
						<Typography sx={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>Kings11SportsAcademy</Typography>
						<Typography sx={{ fontSize: 10.5, color: '#94a3b8' }}>Student Portal</Typography>
					</Box>
				</Stack>

				<Stack gap={0.6}>
					{sideMenu.map((item) => (
						<Box
							key={item.label}
							sx={{
								p: 1.1,
								borderRadius: 2,
								display: 'flex',
								alignItems: 'center',
								gap: 1.1,
								color: item.active ? '#1d4ed8' : '#64748b',
								bgcolor: item.active ? '#eaf1ff' : 'transparent',
								fontWeight: item.active ? 700 : 500,
								position: 'relative',
								transition: 'all 0.2s ease',
								'&:hover': {
									bgcolor: '#eef4ff',
									color: '#1d4ed8',
								},
								'&::before': item.active
									? {
											content: '""',
											position: 'absolute',
											left: 0,
											top: 8,
											bottom: 8,
											width: 3,
											borderRadius: 999,
											bgcolor: '#1d4ed8',
										}
									: {},
							}}
						>
							<Box sx={{ fontSize: 14 }}>{item.icon}</Box>
							<Typography sx={{ fontSize: 12 }}>{item.label}</Typography>
						</Box>
					))}
				</Stack>
			</Box>

			<Box sx={{ flex: 1, p: 3 }}>
				<Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
					<Stack direction="row" gap={2} alignItems="center">
						{topTabs.map((tab) => (
							<Typography
								key={tab}
								sx={{
									fontSize: 12.5,
									fontWeight: tab === 'Profile' ? 700 : 500,
									color: tab === 'Profile' ? '#1d4ed8' : '#64748b',
									cursor: 'pointer',
									transition: 'color 0.2s ease',
									'&:hover': { color: '#1d4ed8' },
								}}
							>
								{tab}
							</Typography>
						))}
					</Stack>
					<Stack direction="row" alignItems="center" gap={1.2}>
						<IconButton sx={{ width: 32, height: 32, border: '1px solid #e8edf5' }}>🔔</IconButton>
						<Avatar sx={{ width: 32, height: 32, bgcolor: '#1d4ed8' }}>A</Avatar>
					</Stack>
				</Stack>

				<Paper
					elevation={0}
					sx={{
						p: 2.4,
						borderRadius: 2.5,
						border: '1px solid #e8edf5',
						bgcolor: '#fff',
						animation: 'fadeUp 0.5s ease both',
					}}
				>
					<Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'flex-start', md: 'center' }} justifyContent="space-between" gap={2}>
						<Stack direction="row" gap={2} alignItems="center">
							<Avatar src="https://i.pravatar.cc/120?img=32" sx={{ width: 64, height: 64 }} />
							<Box>
								<Typography sx={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>Arjun V. Sharma</Typography>
								<Typography sx={{ fontSize: 11.5, color: '#64748b', mt: 0.2 }}>
									Registration: ECA-2024-089
								</Typography>
								<Stack direction="row" gap={1} sx={{ mt: 0.6 }}>
									<Chip label="Mumbai Academy North" size="small" sx={{ bgcolor: '#f8fafc', color: '#64748b', fontSize: 10.5 }} />
									<Chip label="Joined June 2021" size="small" sx={{ bgcolor: '#f8fafc', color: '#64748b', fontSize: 10.5 }} />
								</Stack>
							</Box>
						</Stack>
						<Stack direction="row" gap={1.2}>
							<Button
								variant="contained"
								sx={{
									bgcolor: '#0b5aa0',
									textTransform: 'none',
									fontSize: 12,
									fontWeight: 600,
									borderRadius: 2,
									px: 2.2,
									transition: 'transform 0.2s ease',
									'&:hover': { bgcolor: '#0a4b86', transform: 'translateY(-2px)' },
								}}
							>
								Message Coach
							</Button>
							<Button
								variant="outlined"
								sx={{
									borderColor: '#e8edf5',
									textTransform: 'none',
									fontSize: 12,
									fontWeight: 600,
									borderRadius: 2,
									px: 2.2,
									'&:hover': { borderColor: '#1d4ed8', color: '#1d4ed8' },
								}}
							>
								Download CV
							</Button>
						</Stack>
					</Stack>
				</Paper>

				<Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} sx={{ mt: 2 }}>
					<Box sx={{ flex: 1 }}>
						<Paper
							elevation={0}
							sx={{
								p: 2.2,
								borderRadius: 2.5,
								border: '1px solid #e8edf5',
								bgcolor: '#fff',
								animation: 'fadeUp 0.6s ease both',
							}}
						>
							<Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.6 }}>
								<Stack direction="row" alignItems="center" gap={1}>
									<Box sx={{ width: 26, height: 26, borderRadius: 1.4, bgcolor: '#eaf1ff', color: '#1d4ed8', display: 'grid', placeItems: 'center' }}>
										🏏
									</Box>
									<Typography sx={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>Batting Career</Typography>
								</Stack>
								<Chip label="Season 2023-24" size="small" sx={{ bgcolor: '#f8fafc', color: '#64748b', fontSize: 10.5 }} />
							</Stack>
							<Stack direction="row" spacing={1.4} sx={{ mb: 1.6 }}>
								{battingStats.map((stat) => (
									<Paper
										key={stat.label}
										elevation={0}
										sx={{
											px: 1.6,
											py: 1.2,
											borderRadius: 2,
											border: '1px solid #eef2f7',
											textAlign: 'center',
											minWidth: 86,
											transition: 'transform 0.2s ease, box-shadow 0.2s ease',
											'&:hover': {
												transform: 'translateY(-3px)',
												boxShadow: '0 12px 20px rgba(15,23,42,0.08)',
											},
										}}
									>
										<Typography sx={{ fontSize: 10.5, color: '#94a3b8', textTransform: 'uppercase' }}>{stat.label}</Typography>
										<Typography sx={{ fontSize: 14.5, fontWeight: 700, color: '#0f172a' }}>{stat.value}</Typography>
									</Paper>
								))}
							</Stack>
							<Divider sx={{ mb: 1.4 }} />
							<Stack direction="row" justifyContent="space-between" alignItems="center">
								<Typography sx={{ fontSize: 11.5, color: '#94a3b8' }}>Form Trend</Typography>
								<Stack direction="row" gap={1}>
									{['100%', '94', '90', '98'].map((value, idx) => (
										<Chip
											key={`${value}-${idx}`}
											label={value}
											size="small"
											sx={{ bgcolor: '#eaf1ff', color: '#1d4ed8', fontWeight: 700, fontSize: 10.5 }}
										/>
									))}
								</Stack>
							</Stack>
						</Paper>

						<Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
							<Paper elevation={0} sx={{ flex: 1, p: 2.2, borderRadius: 2.5, border: '1px solid #e8edf5', bgcolor: '#fff' }}>
								<Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.6 }}>
									<Box sx={{ width: 26, height: 26, borderRadius: 1.4, bgcolor: '#eaf1ff', color: '#1d4ed8', display: 'grid', placeItems: 'center' }}>
										🎯
									</Box>
									<Typography sx={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>Bowling</Typography>
								</Stack>
								<Stack spacing={1.2}>
									{bowlingStats.map((item) => (
										<Box key={item.label}>
											<Typography sx={{ fontSize: 10.5, color: '#94a3b8', textTransform: 'uppercase' }}>{item.label}</Typography>
											<Typography sx={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>{item.value}</Typography>
										</Box>
									))}
								</Stack>
							</Paper>

							<Paper elevation={0} sx={{ flex: 1, p: 2.2, borderRadius: 2.5, border: '1px solid #e8edf5', bgcolor: '#fff' }}>
								<Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.6 }}>
									<Box sx={{ width: 26, height: 26, borderRadius: 1.4, bgcolor: '#eaf1ff', color: '#1d4ed8', display: 'grid', placeItems: 'center' }}>
										📇
									</Box>
									<Typography sx={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>Contact & Personal Info</Typography>
								</Stack>
								<Stack spacing={1.2}>
									{contactInfo.map((info) => (
										<Box key={info.label}>
											<Typography sx={{ fontSize: 10.5, color: '#94a3b8', textTransform: 'uppercase' }}>{info.label}</Typography>
											<Typography sx={{ fontSize: 12.5, color: '#0f172a', fontWeight: 600 }}>{info.value}</Typography>
										</Box>
									))}
									{personalInfo.map((info) => (
										<Box key={info.label}>
											<Typography sx={{ fontSize: 10.5, color: '#94a3b8', textTransform: 'uppercase' }}>{info.label}</Typography>
											<Typography sx={{ fontSize: 12.5, color: '#0f172a', fontWeight: 600 }}>{info.value}</Typography>
										</Box>
									))}
								</Stack>
							</Paper>
						</Stack>
					</Box>

					<Box sx={{ width: { xs: '100%', lg: 320 } }}>
						<Paper
							elevation={0}
							sx={{
								p: 2.2,
								borderRadius: 2.5,
								border: '1px solid #e8edf5',
								bgcolor: '#0b5aa0',
								color: '#fff',
								animation: 'fadeUp 0.7s ease both',
								position: 'relative',
								overflow: 'hidden',
							}}
						>
							<Box
								sx={{
									position: 'absolute',
									right: -12,
									top: -10,
									width: 120,
									height: 120,
									borderRadius: '50%',
									bgcolor: 'rgba(255,255,255,0.12)',
								}}
							/>
							<Typography sx={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', mb: 1.2 }}>
								Player of the Month
							</Typography>
							<Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.85)' }}>
								Reward for outstanding performance in domestic entry competitions.
							</Typography>
							<Typography sx={{ fontSize: 14, fontWeight: 700, mt: 2 }}>AUG 2024</Typography>
							<Button
								variant="contained"
								sx={{
									mt: 2,
									bgcolor: '#f9b90e',
									color: '#7b4e00',
									textTransform: 'none',
									fontWeight: 700,
									borderRadius: 2,
									'&:hover': { bgcolor: '#f1b000' },
								}}
							>
								Elite Pro
							</Button>
						</Paper>

						<Paper
							elevation={0}
							sx={{
								p: 2.2,
								mt: 2,
								borderRadius: 2.5,
								border: '1px solid #e8edf5',
								bgcolor: '#fff',
								animation: 'fadeUp 0.8s ease both',
							}}
						>
							<Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.2 }}>
								<Typography sx={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>Performance Trajectory</Typography>
								<Chip label="1 Year" size="small" sx={{ bgcolor: '#eaf1ff', color: '#1d4ed8', fontWeight: 700, fontSize: 10.5 }} />
							</Stack>
							<Box
								sx={{
									height: 120,
									borderRadius: 2,
									bgcolor: '#f8fafc',
									border: '1px dashed #e2e8f0',
									display: 'grid',
									placeItems: 'center',
									color: '#94a3b8',
									fontSize: 12,
								}}
							>
								Coming Soon...
							</Box>
						</Paper>
					</Box>
				</Stack>
			</Box>
		</Box>
	)
}
