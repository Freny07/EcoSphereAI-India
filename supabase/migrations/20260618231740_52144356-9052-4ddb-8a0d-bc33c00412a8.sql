
ALTER TABLE public.community_posts
  ADD CONSTRAINT community_posts_user_profile_fk FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;
ALTER TABLE public.comments
  ADD CONSTRAINT comments_user_profile_fk FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;
