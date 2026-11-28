-- Max 5 comments per user per minute, enforced in the database
create index comments_user_created_idx on public.comments (user_id, created_at desc);

create function public.enforce_comment_rate_limit()
    returns trigger
    language plpgsql
security definer set search_path = ''
as $$
begin
  if (
select count(*) from public.comments
where user_id = new.user_id
  and created_at > now() - interval '1 minute'
    ) >= 5 then
    raise exception 'Too many comments. Please wait a minute before posting again.'
    using errcode = 'P0001';
end if;
return new;
end;
$$;

create trigger comments_rate_limit
    before insert on public.comments
    for each row execute function public.enforce_comment_rate_limit();