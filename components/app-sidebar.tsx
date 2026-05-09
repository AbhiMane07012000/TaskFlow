"use-client";
import Link from "next/link";
import { FolderKanban, CheckSquare, User, ListTodo } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";


export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-white">
            <ListTodo size={18} />
          </div>

          <div>
            <h1 className="text-sm font-semibold">TaskFlow Pro</h1>
            <p className="text-xs text-muted-foreground">Project Management</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>

          <SidebarMenuButton>
            <FolderKanban size={16} />
            <Link href="/projects">Projects</Link>
          </SidebarMenuButton>

          <SidebarMenuButton>
            <CheckSquare size={16} />
            <Link href="/tasks">Tasks</Link>
          </SidebarMenuButton>

        </SidebarGroup>
        
        <SidebarSeparator />
        
        {/* <SidebarGroup>
          <SidebarMenuButton>
            <CheckSquare size={16} />
            <Link href="/admin">Admin settings</Link>
          </SidebarMenuButton>
        </SidebarGroup> */}

      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <User size={16} />

              <div className="flex flex-col text-left">
                <span className="text-sm font-medium">Abhijeet Mane</span>

                <span className="text-xs text-muted-foreground">
                  abhijeet@example.com
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
