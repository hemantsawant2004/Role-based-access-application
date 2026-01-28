import { Request, Response, NextFunction } from "express";

export const authorizeRole = (role: string) => {
  return (req: any, res: Response, next: NextFunction) => {
    const userRole = req.user?.role?.toLowerCase(); 
    if (!userRole || userRole !== role.toLowerCase()) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};

export const authorizeRoles = (roles: string[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    const userRole = req.user?.role?.toLowerCase();
    if (!userRole || !roles.map(r => r.toLowerCase()).includes(userRole)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};
