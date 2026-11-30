import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "@/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProfile } from "../hooks/use-profile";
import { useUpdateUsername } from "../hooks/use-update-username";

export function UsernameSection() {
	const { user } = useAuth();
	const { data: profile } = useProfile();
	const { form, isPending } = useUpdateUsername();
	// The auth context has no user in single-user mode, so the field would be
	// blank: fall back to the profile from /users/me.
	const current = user?.username ?? profile?.username ?? "";

	useEffect(() => {
		if (current && !form.state.isDirty) form.setFieldValue("username", current);
	}, [current, form]);

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				e.stopPropagation();
				form.handleSubmit();
			}}
		>
			<form.Field name="username">
				{(field) => (
					<div className="flex flex-col gap-1">
						<div className="flex gap-2">
							<Input
								id="username"
								name="username"
								type="text"
								autoComplete="username"
								value={field.state.value}
								onChange={(e) => field.handleChange(e.target.value)}
								onBlur={field.handleBlur}
								disabled={isPending}
								className="flex-1"
							/>
							<form.Subscribe
								selector={(s) => [s.canSubmit, s.isSubmitting] as const}
							>
								{([canSubmit, isSubmitting]) => {
									const isModified = field.state.value !== current;
									return (
										<Button
											type="submit"
											disabled={!canSubmit || !isModified || isPending}
										>
											{(isSubmitting || isPending) && (
												<Loader2 className="mr-1.5 size-4 animate-spin" />
											)}
											Update
										</Button>
									);
								}}
							</form.Subscribe>
						</div>
						{field.state.meta.errors
							.filter((err) => err !== undefined)
							.map((err) => {
								const message = typeof err === "string" ? err : err.message;
								return (
									<p key={message} className="text-xs text-destructive">
										{message}
									</p>
								);
							})}
					</div>
				)}
			</form.Field>
		</form>
	);
}
