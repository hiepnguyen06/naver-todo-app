import { DatePicker } from "@ark-ui/react";
import {
	Box,
	Input,
	IconButton,
	Button,
	Portal as ChakraPortal,
} from "@chakra-ui/react";
import { LuCalendar, LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";

export default function DateSelect() {
	return (
		<DatePicker.Root positioning={{ sameWidth: true }}>
			{/* Label */}
			<DatePicker.Label asChild>
				<Box mb="1.5" fontSize="sm" color="fg.muted">
					Label
				</Box>
			</DatePicker.Label>

			{/* Control row: Chakra Input + IconButtons */}
			<DatePicker.Control asChild>
				<Box display="flex" alignItems="center" gap="2">
					<DatePicker.Input asChild>
						<Input
							placeholder="Select date"
							readOnly
							rounded="xl"
						/>
					</DatePicker.Input>

					<DatePicker.Trigger asChild>
						<IconButton
							aria-label="Open calendar"
							variant="outline"
							rounded="xl"
						/>
						<LuCalendar />
					</DatePicker.Trigger>

					<DatePicker.ClearTrigger asChild>
						<Button size="sm" variant="ghost">
							Clear
						</Button>
						<LuX />
					</DatePicker.ClearTrigger>
				</Box>
			</DatePicker.Control>

			{/* Popover */}
			<ChakraPortal>
				<DatePicker.Positioner asChild>
					<Box
						mt="2"
						bg="bg"
						borderWidth="1px"
						borderColor="border"
						shadow="lg"
						rounded="2xl"
						p="3"
					>
						<DatePicker.Content>
							{/* Optional quick selects */}
							<Box display="flex" gap="2" mb="2">
								<DatePicker.YearSelect />
								<DatePicker.MonthSelect />
							</Box>

							{/* Day view */}
							<DatePicker.View view="day">
								<DatePicker.Context>
									{(api) => (
										<>
											<Box
												display="flex"
												alignItems="center"
												justifyContent="space-between"
												mb="2"
											>
												<DatePicker.PrevTrigger asChild>
													<Button
														size="xs"
														variant="ghost"
													>
														Prev
													</Button>
													<LuChevronLeft />
												</DatePicker.PrevTrigger>

												<DatePicker.ViewTrigger>
													<DatePicker.RangeText />
												</DatePicker.ViewTrigger>

												<DatePicker.NextTrigger asChild>
													<Button
														size="xs"
														variant="ghost"
													>
														Next
													</Button>
													<LuChevronRight />
												</DatePicker.NextTrigger>
											</Box>

											<DatePicker.Table>
												<DatePicker.TableHead>
													<DatePicker.TableRow>
														{api.weekDays.map(
															(w, i) => (
																<DatePicker.TableHeader
																	key={i}
																>
																	{w.short}
																</DatePicker.TableHeader>
															)
														)}
													</DatePicker.TableRow>
												</DatePicker.TableHead>

												<DatePicker.TableBody>
													{api.weeks.map(
														(week, i) => (
															<DatePicker.TableRow
																key={i}
															>
																{week.map(
																	(
																		day,
																		j
																	) => (
																		<DatePicker.TableCell
																			key={
																				j
																			}
																			value={
																				day
																			}
																		>
																			<DatePicker.TableCellTrigger>
																				{
																					day.day
																				}
																			</DatePicker.TableCellTrigger>
																		</DatePicker.TableCell>
																	)
																)}
															</DatePicker.TableRow>
														)
													)}
												</DatePicker.TableBody>
											</DatePicker.Table>
										</>
									)}
								</DatePicker.Context>
							</DatePicker.View>

							{/* Month view */}
							<DatePicker.View view="month">
								<DatePicker.Context>
									{(api) => (
										<>
											<Box
												display="flex"
												alignItems="center"
												justifyContent="space-between"
												mb="2"
											>
												<DatePicker.PrevTrigger asChild>
													<Button
														size="xs"
														variant="ghost"
													>
														Prev
													</Button>
													<LuChevronLeft />
												</DatePicker.PrevTrigger>

												<DatePicker.ViewTrigger>
													<DatePicker.RangeText />
												</DatePicker.ViewTrigger>

												<DatePicker.NextTrigger asChild>
													<Button
														size="xs"
														variant="ghost"
													>
														Next
													</Button>
													<LuChevronRight />
												</DatePicker.NextTrigger>
											</Box>

											<DatePicker.Table>
												<DatePicker.TableBody>
													{api
														.getMonthsGrid({
															columns: 4,
															format: "short",
														})
														.map((row, i) => (
															<DatePicker.TableRow
																key={i}
															>
																{row.map(
																	(m, j) => (
																		<DatePicker.TableCell
																			key={
																				j
																			}
																			value={
																				m.value
																			}
																		>
																			<DatePicker.TableCellTrigger>
																				{
																					m.label
																				}
																			</DatePicker.TableCellTrigger>
																		</DatePicker.TableCell>
																	)
																)}
															</DatePicker.TableRow>
														))}
												</DatePicker.TableBody>
											</DatePicker.Table>
										</>
									)}
								</DatePicker.Context>
							</DatePicker.View>

							{/* Year view */}
							<DatePicker.View view="year">
								<DatePicker.Context>
									{(api) => (
										<>
											<Box
												display="flex"
												alignItems="center"
												justifyContent="space-between"
												mb="2"
											>
												<DatePicker.PrevTrigger asChild>
													<Button
														size="xs"
														variant="ghost"
													>
														Prev
													</Button>
													<LuChevronLeft />
												</DatePicker.PrevTrigger>

												<DatePicker.ViewTrigger>
													<DatePicker.RangeText />
												</DatePicker.ViewTrigger>

												<DatePicker.NextTrigger asChild>
													<Button
														size="xs"
														variant="ghost"
													>
														Next
													</Button>
													<LuChevronRight />
												</DatePicker.NextTrigger>
											</Box>

											<DatePicker.Table>
												<DatePicker.TableBody>
													{api
														.getYearsGrid({
															columns: 4,
														})
														.map((row, i) => (
															<DatePicker.TableRow
																key={i}
															>
																{row.map(
																	(yr, j) => (
																		<DatePicker.TableCell
																			key={
																				j
																			}
																			value={
																				yr.value
																			}
																		>
																			<DatePicker.TableCellTrigger>
																				{
																					yr.label
																				}
																			</DatePicker.TableCellTrigger>
																		</DatePicker.TableCell>
																	)
																)}
															</DatePicker.TableRow>
														))}
												</DatePicker.TableBody>
											</DatePicker.Table>
										</>
									)}
								</DatePicker.Context>
							</DatePicker.View>
						</DatePicker.Content>
					</Box>
				</DatePicker.Positioner>
			</ChakraPortal>
		</DatePicker.Root>
	);
}
