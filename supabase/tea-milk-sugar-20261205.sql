-- Add optional milk and sugar choices to black tea without changing hot or ice options.
begin;
do $migration$
declare
  current_menu jsonb;
  options_path text[];
  current_options jsonb;
  matching_count integer;
  milk_option jsonb := jsonb_build_object(
    'id', 'milk', 'label', 'ミルク',
    'choices', jsonb_build_array('ミルクあり', 'ミルクなし'), 'required', false
  );
  sugar_option jsonb := jsonb_build_object(
    'id', 'sugar', 'label', '砂糖',
    'choices', jsonb_build_array('砂糖あり', '砂糖なし'), 'required', false
  );
begin
  perform pg_advisory_xact_lock(hashtext('tea-milk-sugar-20261205'));
  select menu into current_menu from public.drink_app_settings
    where id = 'main' for update;
  if current_menu is null or jsonb_typeof(current_menu) <> 'array' then
    raise exception 'Shared menu is missing';
  end if;

  select array[(category_position - 1)::text, 'items',
               (item_position - 1)::text, 'optionGroups']
    into options_path
    from jsonb_array_elements(current_menu) with ordinality categories(category, category_position),
         jsonb_array_elements(category->'items') with ordinality items(item, item_position)
    where category->>'id' = 'water-tea'
      and item->>'id' = 'item-1783049181927'
      and item->>'name' = '紅茶';
  if options_path is null then
    raise exception 'Black tea is missing or has changed';
  end if;
  current_options := current_menu #> options_path;
  if jsonb_typeof(current_options) <> 'array' then
    raise exception 'Black tea options are invalid';
  end if;

  select count(*) into matching_count from jsonb_array_elements(current_options) option
    where option->>'id' in ('milk', 'sugar')
       or option->>'label' in ('ミルク', '砂糖');
  if matching_count = 2 and current_options @> jsonb_build_array(milk_option, sugar_option) then
    return;
  elsif matching_count <> 0 then
    raise exception 'Black tea already has incompatible milk or sugar options';
  end if;

  update public.drink_app_settings
     set menu = jsonb_set(current_menu, options_path,
       current_options || jsonb_build_array(milk_option, sugar_option)),
         updated_at = now()
   where id = 'main';
end $migration$;
commit;
