# Architecture rules

- APPGGs pelo mundo uses the shared draft/publish CMS; its image field uploads to the existing editor-only noticias bucket to reuse protected media storage.

- Wiki pages use the public WikiLayout at /wiki; legacy associate URLs redirect with query and anchors preserved, while comment and editorial permissions remain unchanged to keep published knowledge public without exposing private discussions.

- Bulk CMS publishing runs as SECURITY INVOKER with the existing editor check and table allowlist, so publication respects each collection's row-level permissions.

- News collection runs in a Cloud Edge Function with editor or managed-schedule authentication; service-only transactional procedures reserve one daily run and save unpublished drafts, preventing concurrent spending and duplicate publication.