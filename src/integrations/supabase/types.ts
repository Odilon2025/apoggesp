export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      appggs_mundo: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      associado_avisos: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      associate_whitelist: {
        Row: {
          added_at: string
          email: string
          note: string | null
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          email: string
          note?: string | null
        }
        Update: {
          added_at?: string
          email?: string
          note?: string | null
        }
        Relationships: []
      }
      atlas_carreiras: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      atos_normativos_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      atuacao_destaques: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      biblioteca_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      casos_atuacao: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      clipping_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      cms_notas: {
        Row: {
          alvo: string
          alvo_label: string | null
          autor_email: string
          campo: string | null
          created_at: string
          escopo: string
          id: string
          resolvida_em: string | null
          resolvida_por: string | null
          status: string
          texto: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alvo: string
          alvo_label?: string | null
          autor_email: string
          campo?: string | null
          created_at?: string
          escopo: string
          id?: string
          resolvida_em?: string | null
          resolvida_por?: string | null
          status?: string
          texto: string
          updated_at?: string
        }
        Update: {
          alvo?: string
          alvo_label?: string | null
          autor_email?: string
          campo?: string | null
          created_at?: string
          escopo?: string
          id?: string
          resolvida_em?: string | null
          resolvida_por?: string | null
          status?: string
          texto?: string
          updated_at?: string
        }
        Relationships: []
      }
      cronologia_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      entrevistas_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      grupos_trabalho: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      jurisprudencia_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      links_uteis_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      mapa_atores_conexoes: {
        Row: {
          created_at: string
          criado_por: string
          descricao: string | null
          destino_id: string
          id: string
          origem_id: string
          rotulo: string
          sentimento: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criado_por: string
          descricao?: string | null
          destino_id: string
          id?: string
          origem_id: string
          rotulo: string
          sentimento?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          criado_por?: string
          descricao?: string | null
          destino_id?: string
          id?: string
          origem_id?: string
          rotulo?: string
          sentimento?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mapa_atores_conexoes_destino_id_fkey"
            columns: ["destino_id"]
            isOneToOne: false
            referencedRelation: "mapa_atores_nos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mapa_atores_conexoes_origem_id_fkey"
            columns: ["origem_id"]
            isOneToOne: false
            referencedRelation: "mapa_atores_nos"
            referencedColumns: ["id"]
          },
        ]
      }
      mapa_atores_nos: {
        Row: {
          created_at: string
          criado_por: string
          descricao: string | null
          id: string
          nome: string
          posicao_x: number | null
          posicao_y: number | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criado_por: string
          descricao?: string | null
          id?: string
          nome: string
          posicao_x?: number | null
          posicao_y?: number | null
          tipo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          criado_por?: string
          descricao?: string | null
          id?: string
          nome?: string
          posicao_x?: number | null
          posicao_y?: number | null
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      noticias: {
        Row: {
          autor: string
          capa_url: string | null
          conteudo: string
          created_at: string
          id: string
          publicado: boolean
          publicado_em: string
          resumo: string
          slug: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor: string
          capa_url?: string | null
          conteudo: string
          created_at?: string
          id?: string
          publicado?: boolean
          publicado_em?: string
          resumo: string
          slug: string
          titulo: string
          updated_at?: string
        }
        Update: {
          autor?: string
          capa_url?: string | null
          conteudo?: string
          created_at?: string
          id?: string
          publicado?: boolean
          publicado_em?: string
          resumo?: string
          slug?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      noticias_coleta_config: {
        Row: {
          cursor_id: number
          id: number
          pausado: boolean
          ultimo_erro: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cursor_id?: number
          id?: number
          pausado?: boolean
          ultimo_erro?: string | null
          updated_at?: string
        }
        Update: {
          cursor_id?: number
          id?: number
          pausado?: boolean
          ultimo_erro?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      noticias_coleta_execucoes: {
        Row: {
          created_at: string
          descobertos: number
          dia: string
          erro: string | null
          extraidos: number
          finished_at: string | null
          id: string
          nomes: NonNullable<Json>
          rascunhos: number
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descobertos?: number
          dia: string
          erro?: string | null
          extraidos?: number
          finished_at?: string | null
          id?: string
          nomes?: NonNullable<Json>
          rascunhos?: number
          status?: string
        }
        Update: {
          created_at?: string
          descobertos?: number
          dia?: string
          erro?: string | null
          extraidos?: number
          finished_at?: string | null
          id?: string
          nomes?: NonNullable<Json>
          rascunhos?: number
          status?: string
        }
        Relationships: []
      }
      noticias_coleta_fontes: {
        Row: {
          created_at: string
          data_fonte: string | null
          execucao_id: string | null
          hash: string | null
          noticia_id: string | null
          status: string
          titulo: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_fonte?: string | null
          execucao_id?: string | null
          hash?: string | null
          noticia_id?: string | null
          status?: string
          titulo?: string | null
          url: string
        }
        Update: {
          created_at?: string
          data_fonte?: string | null
          execucao_id?: string | null
          hash?: string | null
          noticia_id?: string | null
          status?: string
          titulo?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "noticias_coleta_fontes_execucao_id_fkey"
            columns: ["execucao_id"]
            isOneToOne: false
            referencedRelation: "noticias_coleta_execucoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "noticias_coleta_fontes_noticia_id_fkey"
            columns: ["noticia_id"]
            isOneToOne: false
            referencedRelation: "noticias"
            referencedColumns: ["id"]
          },
        ]
      }
      noticias_coleta_nomes: {
        Row: {
          id: number
          nome: string
          orgao: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          nome: string
          orgao: string
        }
        Update: {
          id?: never
          nome?: string
          orgao?: string
        }
        Relationships: []
      }
      noticias_editores: {
        Row: {
          added_at: string
          email: string
          nome: string | null
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          email: string
          nome?: string | null
        }
        Update: {
          added_at?: string
          email?: string
          nome?: string | null
        }
        Relationships: []
      }
      observatorio_categorias: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      observatorio_indicadores: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      page_fields: {
        Row: {
          descricao: string | null
          key: string
          ordem: number
          pagina: string
          tem_rascunho: boolean
          tipo: string
          updated_at: string
          updated_by: string | null
          value_publicado: string | null
          value_rascunho: string | null
        }
        ComputedFields: never
        Insert: {
          descricao?: string | null
          key: string
          ordem?: number
          pagina: string
          tem_rascunho?: boolean
          tipo?: string
          updated_at?: string
          updated_by?: string | null
          value_publicado?: string | null
          value_rascunho?: string | null
        }
        Update: {
          descricao?: string | null
          key?: string
          ordem?: number
          pagina?: string
          tem_rascunho?: boolean
          tipo?: string
          updated_at?: string
          updated_by?: string | null
          value_publicado?: string | null
          value_rascunho?: string | null
        }
        Relationships: []
      }
      planos_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      publicacoes_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      snapshot_carreira: {
        Row: {
          dados_publicado: Json | null
          dados_rascunho: Json | null
          id: string
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          id?: string
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          id?: string
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      transparencia_itens: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      valorizacao_acoes: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      votacao_comentarios: {
        Row: {
          autor_email: string
          created_at: string
          id: string
          texto: string
          updated_at: string
          votacao_id: string
        }
        ComputedFields: never
        Insert: {
          autor_email: string
          created_at?: string
          id?: string
          texto: string
          updated_at?: string
          votacao_id: string
        }
        Update: {
          autor_email?: string
          created_at?: string
          id?: string
          texto?: string
          updated_at?: string
          votacao_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "votacao_comentarios_votacao_id_fkey"
            columns: ["votacao_id"]
            isOneToOne: false
            referencedRelation: "votacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      votacao_votos: {
        Row: {
          created_at: string
          id: string
          updated_at: string
          votacao_id: string
          votante_email: string
          votante_nome: string | null
          voto: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          updated_at?: string
          votacao_id: string
          votante_email: string
          votante_nome?: string | null
          voto: string
        }
        Update: {
          created_at?: string
          id?: string
          updated_at?: string
          votacao_id?: string
          votante_email?: string
          votante_nome?: string | null
          voto?: string
        }
        Relationships: [
          {
            foreignKeyName: "votacao_votos_votacao_id_fkey"
            columns: ["votacao_id"]
            isOneToOne: false
            referencedRelation: "votacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      votacoes: {
        Row: {
          closed_at: string | null
          created_at: string
          criado_por: string
          descricao: string | null
          id: string
          status: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_at?: string
          criado_por: string
          descricao?: string | null
          id?: string
          status?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          criado_por?: string
          descricao?: string | null
          id?: string
          status?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      wiki_verbetes: {
        Row: {
          created_at: string
          dados_publicado: Json | null
          dados_rascunho: Json | null
          deletado: boolean
          id: string
          ordem: number
          publicado: boolean
          tem_rascunho: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          dados_publicado?: Json | null
          dados_rascunho?: Json | null
          deletado?: boolean
          id?: string
          ordem?: number
          publicado?: boolean
          tem_rascunho?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      page_fields_publicos: {
        Row: {
          key: string | null
          ordem: number | null
          pagina: string | null
          tipo: string | null
          value_publicado: string | null
        }
        ComputedFields: never
        Insert: {
          key?: string | null
          ordem?: number | null
          pagina?: string | null
          tipo?: string | null
          value_publicado?: string | null
        }
        Update: {
          key?: string | null
          ordem?: number | null
          pagina?: string | null
          tipo?: string | null
          value_publicado?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      discard_field_draft: { Args: { _key: string }; Returns: undefined }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      iniciar_coleta_noticias: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      is_associate: { Args: { _email: string }; Returns: boolean }
      is_editor: { Args: { _email: string }; Returns: boolean }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      publish_cms_all: { Args: { _table: string }; Returns: undefined }
      publish_cms_item: {
        Args: { _id: string; _table: string }
        Returns: undefined
      }
      publish_field: { Args: { _key: string }; Returns: undefined }
      publish_page: { Args: { _pagina: string }; Returns: undefined }
      publish_snapshot: { Args: Record<PropertyKey, never>; Returns: undefined }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      retomar_coleta_noticias: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      salvar_rascunho_coleta: {
        Args: {
          _conteudo: string
          _execucao: string
          _resumo: string
          _titulo: string
          _url: string
        }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
